import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

const cycles = {
  "ciclo-1": {
    title: "Emergência das iniciativas nas universidades",
    period: "1993–2002",
    match: ["ciclo 1", "emergencia das iniciativas nas universidades"],
    start: 1993,
    end: 2002
  },
  "ciclo-2": {
    title: "Institucionalização das políticas públicas",
    period: "2003–2010",
    match: ["ciclo 2", "institucionalizacao das politicas publicas"],
    start: 2003,
    end: 2010
  },
  "ciclo-3": {
    title: "Transversalidade e redes",
    period: "2011–2016",
    match: ["ciclo 3", "transversalidade e redes"],
    start: 2011,
    end: 2016
  },
  "ciclo-4": {
    title: "Desmonte das políticas públicas e resistência",
    period: "2016–2022",
    match: ["ciclo 4", "desmonte das politicas publicas e resistencia"],
    start: 2016,
    end: 2022
  },
  "ciclo-5": {
    title: "Reconstrução e reinvenção",
    period: "2023–atual",
    match: ["ciclo 5", "reconstrucao e reinvencao"],
    start: 2023,
    end: 2100
  }
};

const eventTypeMap = new Map([
  ["acao de movimento social", "Ação de movimento social"],
  ["movimento social", "Ação de movimento social"],
  ["acao de universidade", "Ação de universidade"],
  ["universidade", "Ação de universidade"],
  ["acao de movimento social e universidade", "Ação de movimento social e universidade"],
  ["movimento social e universidade", "Ação de movimento social e universidade"],
  ["acao relativa a legislacao", "Ação relativa à legislação"],
  ["legislacao", "Ação relativa à legislação"],
  ["acao relativa a politicas publicas federais", "Ação relativa a políticas públicas federais"],
  ["acao relativa a politica publica federal", "Ação relativa a políticas públicas federais"],
  ["politica publica federal", "Ação relativa a políticas públicas federais"],
  ["politicas publicas federais", "Ação relativa a políticas públicas federais"],
  ["contexto", "Contexto"]
]);

const aliases = {
  cycle: ["ciclo", "ciclos"],
  date: ["data", "ano", "periodo", "periodo do evento"],
  eventType: ["tipo de evento", "tipo do evento", "tipo"],
  subtype: ["subtipo", "sub tipo", "categoria", "antecedentes"],
  title: ["fato", "titulo", "título"],
  description: ["descricao", "descrição", "texto", "descritivo", "descricao do evento"],
  source: ["fonte", "fontes", "referencia", "referência", "link", "links"],
  highlight: ["destacar na visualizacao", "destacar na visualização", "destaque", "highlight"],
  image: ["imagem", "image", "url imagem"],
  caseStudy: ["estudo de caso", "case study", "case_study_url"]
};

const monthNames = new Map([
  ["janeiro", "01"],
  ["jan", "01"],
  ["fevereiro", "02"],
  ["fev", "02"],
  ["marco", "03"],
  ["março", "03"],
  ["mar", "03"],
  ["abril", "04"],
  ["abr", "04"],
  ["maio", "05"],
  ["mai", "05"],
  ["junho", "06"],
  ["jun", "06"],
  ["julho", "07"],
  ["jul", "07"],
  ["agosto", "08"],
  ["ago", "08"],
  ["setembro", "09"],
  ["set", "09"],
  ["outubro", "10"],
  ["out", "10"],
  ["novembro", "11"],
  ["nov", "11"],
  ["dezembro", "12"],
  ["dez", "12"]
]);

const args = parseArgs(process.argv.slice(2));
const input = args.input || findWorkbook(projectRoot);
const output = args.output || path.join(projectRoot, "public", "data", "timeline.json");

if (!input) {
  console.warn("Nenhuma planilha .xlsx encontrada. Mantendo public/data/timeline.json atual.");
  console.warn("Para converter a base real, informe --input caminho/arquivo.xlsx.");
} else {
  const events = convertWorkbook(input);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(events, null, 2), "utf8");
  console.log(`Convertidos ${events.length} eventos para ${path.relative(projectRoot, output)}.`);
}

function convertWorkbook(inputPath) {
  const workbook = XLSX.readFile(inputPath, { cellDates: true });
  const sheetName = workbook.SheetNames[0];
  const matrix = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: "", raw: false });
  const { headerRowIndex, columns } = detectColumns(matrix);
  let currentCycle = "";

  return matrix
    .slice(headerRowIndex + 1)
    .map((row, index) => {
      const rawCycle = cell(row, columns.cycle);
      if (cleanText(rawCycle)) currentCycle = rawCycle;
      if (!hasEventContent(row, columns)) return null;
      return normalizeRow(row, columns, index + headerRowIndex + 1, currentCycle);
    })
    .filter(Boolean)
    .filter((event) => event.title || event.description)
    .sort((a, b) => a.date_sort.localeCompare(b.date_sort) || a.title.localeCompare(b.title, "pt-BR"))
    .map((event, index) => ({
      ...event,
      id: `evento-${String(index + 1).padStart(3, "0")}`
    }));
}

function hasEventContent(row, columns) {
  return [columns.date, columns.eventType, columns.subtype, columns.title, columns.description, columns.source].some(
    (index) => cleanText(cell(row, index))
  );
}

function detectColumns(matrix) {
  const headerRowIndex = matrix.findIndex((row) => {
    const normalized = row.map(normalize);
    return normalized.includes("data") && normalized.some((value) => value.includes("tipo de evento"));
  });

  if (headerRowIndex === -1) {
    throw new Error("Nao foi possivel detectar a linha de cabecalho da planilha.");
  }

  const header = matrix[headerRowIndex];
  const previous = matrix[Math.max(0, headerRowIndex - 1)] || [];

  return {
    headerRowIndex,
    columns: {
      cycle: findColumn(header, previous, aliases.cycle),
      date: findColumn(header, previous, aliases.date),
      eventType: findColumn(header, previous, aliases.eventType),
      subtype: findColumn(header, previous, aliases.subtype),
      title: findColumn(header, previous, aliases.title),
      description: findColumn(header, previous, aliases.description),
      source: findColumn(header, previous, aliases.source),
      highlight: findColumn(header, previous, aliases.highlight),
      image: findColumn(header, previous, aliases.image),
      caseStudy: findColumn(header, previous, aliases.caseStudy)
    }
  };
}

function findColumn(header, previous, fieldAliases) {
  const normalizedAliases = fieldAliases.map(normalize);
  for (let index = 0; index < Math.max(header.length, previous.length); index += 1) {
    const current = normalize(header[index]);
    const above = normalize(previous[index]);
    const combined = `${above} ${current}`.trim();
    if (normalizedAliases.some((alias) => current === alias || above === alias || combined.includes(alias))) {
      return index;
    }
  }
  return -1;
}

function normalizeRow(row, columns, index, currentCycle) {
  const dateLabel = String(cell(row, columns.date) || "").trim();
  const parsedDate = parseDateLabel(dateLabel, index);
  const cycle = resolveCycle(currentCycle || cell(row, columns.cycle), parsedDate.year);
  const eventType = normalizeEventType(cell(row, columns.eventType));

  return {
    id: `evento-${String(index + 1).padStart(3, "0")}`,
    date_label: dateLabel || String(parsedDate.year),
    date_sort: parsedDate.date_sort,
    year: parsedDate.year,
    date_precision: parsedDate.date_precision,
    cycle_id: cycle.id,
    cycle_title: cycle.title,
    cycle_period: cycle.period,
    event_type: eventType,
    event_subtype: cleanText(cell(row, columns.subtype)),
    title: cleanText(cell(row, columns.title)),
    description: cleanText(cell(row, columns.description)),
    source: parseSources(cell(row, columns.source)),
    highlight: parseBoolean(cell(row, columns.highlight)),
    image: cleanText(cell(row, columns.image)) || null,
    case_study_url: cleanText(cell(row, columns.caseStudy)) || null
  };
}

function parseDateLabel(value, index) {
  const original = String(value || "").trim();
  const normalized = normalize(original);

  if (!original) {
    console.warn(`Linha ${index + 2}: data vazia. Usando 1900-01-01.`);
    return { date_sort: "1900-01-01", year: 1900, date_precision: "unknown" };
  }

  const iso = original.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return { date_sort: `${iso[1]}-${iso[2]}-${iso[3]}`, year: Number(iso[1]), date_precision: "day" };

  const brazilian = original.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (brazilian) {
    const year = normalizeYear(brazilian[3]);
    return {
      date_sort: `${year}-${pad2(brazilian[2])}-${pad2(brazilian[1])}`,
      year: Number(year),
      date_precision: "day"
    };
  }

  const decade = normalized.match(/(?:decada|anos)\s+(?:de\s+)?(\d{4})/);
  if (decade) {
    return { date_sort: `${decade[1]}-01-01`, year: Number(decade[1]), date_precision: "decade" };
  }

  for (const [monthName, monthNumber] of monthNames.entries()) {
    const monthPattern = new RegExp(`\\b${normalize(monthName)}\\b\\s*(?:de)?\\s*(\\d{4})`);
    const match = normalized.match(monthPattern);
    if (match) {
      return {
        date_sort: `${match[1]}-${monthNumber}-01`,
        year: Number(match[1]),
        date_precision: "month"
      };
    }
  }

  const year = normalized.match(/\b(19|20)\d{2}\b/);
  if (year) {
    return { date_sort: `${year[0]}-01-01`, year: Number(year[0]), date_precision: "year" };
  }

  console.warn(`Linha ${index + 2}: data "${original}" nao interpretada. Usando 1900-01-01.`);
  return { date_sort: "1900-01-01", year: 1900, date_precision: "unknown" };
}

function resolveCycle(rawCycle, year) {
  const normalized = normalize(rawCycle);
  const byText = Object.entries(cycles).find(([id, cycle]) => {
    return (
      normalized.includes(id) ||
      normalized.includes(normalize(cycle.title)) ||
      normalized.includes(normalize(cycle.period)) ||
      cycle.match.some((matcher) => normalized.includes(matcher))
    );
  });
  if (byText) return { id: byText[0], ...byText[1] };

  const byYear = Object.entries(cycles).find(([, cycle]) => year >= cycle.start && year <= cycle.end);
  if (byYear) return { id: byYear[0], ...byYear[1] };

  console.warn(`Ano ${year} fora dos ciclos previstos. Usando ciclo-1 como fallback.`);
  return { id: "ciclo-1", ...cycles["ciclo-1"] };
}

function normalizeEventType(value) {
  const normalized = normalize(value);
  if (eventTypeMap.has(normalized)) return eventTypeMap.get(normalized);
  const partial = [...eventTypeMap.entries()].find(([key]) => normalized.includes(key) || key.includes(normalized));
  if (partial) return partial[1];
  if (normalized) console.warn(`Tipo de evento "${value}" nao mapeado. Usando Contexto.`);
  return "Contexto";
}

function parseSources(value) {
  const text = cleanText(value);
  if (!text) return [];
  const urls = text.match(/https?:\/\/[^\s;,)\]]+/g) || [];
  if (!urls.length) return [{ label: text, url: null }];
  return urls.map((url, index) => ({ label: `Fonte ${index + 1}`, url }));
}

function parseBoolean(value) {
  const normalized = normalize(value);
  return (
    ["sim", "s", "true", "1", "x", "yes", "destacar", "destaque", "destacar na visualizacao"].includes(
      normalized
    ) || normalized.includes("destacar")
  );
}

function cell(row, index) {
  return index >= 0 ? row[index] : "";
}

function findWorkbook(root) {
  const searchRoots = [root, path.resolve(root, "..")];
  for (const searchRoot of searchRoots) {
    const entries = fs.readdirSync(searchRoot, { withFileTypes: true });
    const direct = entries.find(
      (entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".xlsx") && !entry.name.startsWith("~$")
    );
    if (direct) return path.join(searchRoot, direct.name);
  }
  return "";
}

function parseArgs(argv) {
  const result = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === "--input") result.input = path.resolve(argv[index + 1]);
    if (argv[index] === "--output") result.output = path.resolve(argv[index + 1]);
  }
  return result;
}

function cleanText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function normalize(value = "") {
  return String(value)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, " ");
}

function normalizeYear(year) {
  const clean = String(year);
  return clean.length === 2 ? `20${clean}` : clean;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}
