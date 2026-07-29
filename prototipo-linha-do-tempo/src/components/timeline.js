import * as d3 from "d3";

const publicPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const cycles = {
  "ciclo-1": {
    label: "Ciclo 1",
    title: "Emergência das iniciativas nas universidades",
    period: "1993-2002",
    color: "#C97C3E",
    texture: publicPath("/assets/textures/Orange_ciclo1.png"),
    labelTexture: publicPath("/assets/textures/FundoTexto_Ciclo1.png")
  },
  "ciclo-2": {
    label: "Ciclo 2",
    title: "Institucionalização das políticas públicas",
    period: "2003-2010",
    color: "#BD3838",
    texture: publicPath("/assets/textures/Red_ciclo2.png"),
    labelTexture: publicPath("/assets/textures/FundoTexto_Ciclo2.png")
  },
  "ciclo-3": {
    label: "Ciclo 3",
    title: "Transversalidade e redes",
    period: "2011-2015",
    color: "#7CA9A0",
    texture: publicPath("/assets/textures/Green_ciclo3.png"),
    labelTexture: publicPath("/assets/textures/FundoTexto_Ciclo3.png")
  },
  "ciclo-4": {
    label: "Ciclo 4",
    title: "Desmonte das políticas públicas",
    period: "2016-2022",
    color: "#7E4E34",
    texture: publicPath("/assets/textures/Brown_Ciclo4.png"),
    labelTexture: publicPath("/assets/textures/FundoTexto_Ciclo4.png")
  },
  "ciclo-5": {
    label: "Ciclo 5",
    title: "Reconstrução e reinvenção",
    period: "2023-2025",
    color: "#A7B74C",
    texture: publicPath("/assets/textures/Blue_Ciclo5.png"),
    labelTexture: publicPath("/assets/textures/FundoTexto_Ciclo5.png")
  }
};

export const eventTypes = {
  "Ação de movimento social": {
    label: "Movimento social",
    icon: "movement",
    iconPath: publicPath("/assets/icons/icone_movimento_social.svg")
  },
  "Ação de universidade": {
    label: "Universidade",
    icon: "university",
    iconPath: publicPath("/assets/icons/icone_universidades.svg")
  },
  "Ação de movimento social e universidade": {
    label: "Movimento social e Universidade",
    icon: "movement-university",
    iconPath: publicPath("/assets/icons/icone_movimento_social_universidade.svg")
  },
  "Ação relativa à legislação": {
    label: "Legislação",
    icon: "law",
    iconPath: publicPath("/assets/icons/icone_legislacao.svg")
  },
  "Ação relativa a políticas públicas federais": {
    label: "Políticas públicas",
    icon: "policy",
    iconPath: publicPath("/assets/icons/icone_politicas_publicas.svg")
  },
  Contexto: {
    label: "Contexto",
    icon: "context",
    iconPath: publicPath("/assets/icons/veja_mais.svg")
  }
};

const VIEWBOX = { width: 2048, height: 1030 };
const AXIS_Y = 970;
const FALLBACK_PATHS = [
  {
    id: "upper",
    d: "M92 865 C240 826 396 768 535 680 C650 604 712 520 794 390 C874 264 987 206 1110 214 C1230 222 1306 268 1382 286"
  },
  {
    id: "lower",
    d: "M1400 652 C1482 618 1575 630 1665 654 C1758 679 1840 634 1906 586 C1952 552 1994 526 2020 512"
  }
];

const PATH_BY_CYCLE = {
  "ciclo-1": "upper",
  "ciclo-2": "upper",
  "ciclo-3": "upper",
  "ciclo-4": "lower",
  "ciclo-5": "lower"
};

const CYCLE_LABELS = {
  "ciclo-1": { x: 312, y: 555, w: 300, h: 282, lines: ["CICLO 1", "Emergência das", "Iniciativas nas", "Universidades"] },
  "ciclo-2": { x: 724, y: 170, w: 310, h: 282, lines: ["CICLO 2", "Institucionalização", "das Políticas Públicas"] },
  "ciclo-3": { x: 1224, y: 446, w: 300, h: 282, lines: ["CICLO 3", "Transversalidade", "e Redes"] },
  "ciclo-4": { x: 1542, y: 500, w: 285, h: 330, lines: ["CICLO 4", "Desmonte", "das Políticas", "Públicas"] },
  "ciclo-5": { x: 1835, y: 430, w: 300, h: 252, lines: ["CICLO 5", "Reconstrução e", "Reinvenção"] }
};

const TERRITORIES = {
  "ciclo-1": { x: -30, y: 455, width: 760, height: 540, opacity: 0.16 },
  "ciclo-2": { x: 500, y: 72, width: 675, height: 585, opacity: 0.12 },
  "ciclo-3": { x: 1084, y: 34, width: 560, height: 500, opacity: 0.12 },
  "ciclo-4": { x: 1234, y: 390, width: 560, height: 560, opacity: 0.12 },
  "ciclo-5": { x: 1660, y: 342, width: 430, height: 375, opacity: 0.13 }
};

const YEAR_ANCHORS = {
  1990: { x: 86, y: 840, pathId: "upper" },
  1993: { x: 120, y: 835, pathId: "upper" },
  1994: { x: 170, y: 810, pathId: "upper" },
  1995: { x: 225, y: 834, pathId: "upper" },
  1996: { x: 275, y: 810, pathId: "upper" },
  1997: { x: 322, y: 777, pathId: "upper" },
  1998: { x: 366, y: 735, pathId: "upper" },
  1999: { x: 432, y: 710, pathId: "upper" },
  2000: { x: 492, y: 706, pathId: "upper" },
  2001: { x: 542, y: 668, pathId: "upper" },
  2002: { x: 600, y: 625, pathId: "upper" },
  2003: { x: 636, y: 526, pathId: "upper" },
  2004: { x: 708, y: 474, pathId: "upper" },
  2005: { x: 736, y: 388, pathId: "upper" },
  2006: { x: 810, y: 320, pathId: "upper" },
  2007: { x: 898, y: 304, pathId: "upper" },
  2008: { x: 955, y: 230, pathId: "upper" },
  2009: { x: 1038, y: 238, pathId: "upper" },
  2010: { x: 1108, y: 146, pathId: "upper" },
  2011: { x: 1152, y: 238, pathId: "upper" },
  2012: { x: 1216, y: 182, pathId: "upper" },
  2013: { x: 1270, y: 226, pathId: "upper" },
  2014: { x: 1336, y: 200, pathId: "upper" },
  2015: { x: 1378, y: 270, pathId: "upper" },
  2016: { x: 1418, y: 628, pathId: "lower" },
  2017: { x: 1478, y: 646, pathId: "lower" },
  2018: { x: 1539, y: 650, pathId: "lower" },
  2019: { x: 1606, y: 666, pathId: "lower" },
  2020: { x: 1670, y: 678, pathId: "lower" },
  2021: { x: 1744, y: 680, pathId: "lower" },
  2022: { x: 1815, y: 660, pathId: "lower" },
  2023: { x: 1884, y: 642, pathId: "lower" },
  2024: { x: 1948, y: 600, pathId: "lower" },
  2025: { x: 1995, y: 558, pathId: "lower" }
};

const FEATURE_MARKERS = [
  { year: 2002, label: "Eleição do\nGoverno Lula (PT)", cycleId: "ciclo-1", dx: -12, anchor: "end" },
  { year: 2003, label: "Início do\nGoverno Lula I", cycleId: "ciclo-2", dx: 12, anchor: "start" },
  { year: 2007, label: "Início do\nGoverno Lula II\n(Reeleição)", cycleId: "ciclo-2", dx: 8, anchor: "start" },
  { year: 2011, label: "Início do\nGoverno\nDilma I", cycleId: "ciclo-3", dx: 8, anchor: "start" },
  { year: 2015, label: "Início do\nGoverno\nDilma II", cycleId: "ciclo-3", dx: -12, anchor: "end" },
  { year: 2016, label: "Derrubada\ndo Governo\nDilma\ne início do\nGoverno\nTemer", cycleId: "ciclo-4", dx: 12, anchor: "start", labelY: AXIS_Y - 134 },
  { year: 2019, label: "Início do\nGoverno\nBolsonaro", cycleId: "ciclo-4", dx: -12, anchor: "end" },
  { year: 2020, label: "Pandemia de\ncovid-19", cycleId: "ciclo-4", dx: 12, anchor: "start" },
  { year: 2022, label: "Nova\neleição do\nGoverno\nLula (PT)", cycleId: "ciclo-4", dx: 8, anchor: "start", labelY: AXIS_Y - 118 },
  { year: 2023, label: "Início do\nGoverno\nLula III", cycleId: "ciclo-5", dx: 10, anchor: "start" }
];

const CLUSTER_OFFSETS = [
  [0, -24],
  [-20, -14],
  [22, -15],
  [-30, 6],
  [31, 8],
  [-13, 24],
  [15, 25],
  [-40, -5],
  [41, -5],
  [0, 39]
];

export async function loadTimelineData(url = publicPath("/data/timeline.json")) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Não foi possível carregar ${url}`);
  }
  const payload = await response.json();
  const events = Array.isArray(payload) ? payload : payload.events;
  return normalizeEvents(events || []);
}

export async function createTimeline({
  container,
  tooltip,
  onSelect,
  onPositioned,
  initialEvents
}) {
  const events = normalizeEvents(initialEvents);
  const paths = FALLBACK_PATHS;
  const state = {
    events,
    activeCycles: new Set(),
    activeTypes: new Set(),
    query: "",
    selectedId: null,
    transform: d3.zoomIdentity
  };

  const svg = d3
    .select(container)
    .append("svg")
    .attr("class", "timeline-svg")
    .attr("viewBox", `0 0 ${VIEWBOX.width} ${VIEWBOX.height}`)
    .attr("role", "img")
    .attr("aria-label", "Linha do tempo sobre universidades e Economia Solidária no Brasil");

  const defs = svg.append("defs");
  createIconMasks(defs);

  const root = svg.append("g").attr("class", "zoom-root");
  const terrainGroup = root.append("g").attr("class", "cycle-territories");
  const markerGroup = root.append("g").attr("class", "time-marker-layer");
  const pathGroup = root.append("g").attr("class", "path-layer");
  const labelGroup = root.append("g").attr("class", "cycle-labels");
  const yearGroup = root.append("g").attr("class", "year-anchor-layer");
  const eventGroup = root.append("g").attr("class", "event-layer");

  pathGroup
    .append("line")
    .attr("class", "timeline-axis")
    .attr("x1", 70)
    .attr("x2", VIEWBOX.width - 70)
    .attr("y1", AXIS_Y)
    .attr("y2", AXIS_Y);

  paths.forEach((pathData) => {
    pathGroup
      .append("path")
      .attr("class", `timeline-path timeline-path-${pathData.id}`)
      .attr("d", pathData.d);
  });

  const zoom = d3
    .zoom()
    .scaleExtent([1, 3.2])
    .translateExtent([
      [-80, -80],
      [VIEWBOX.width + 80, VIEWBOX.height + 80]
    ])
    .on("zoom", (event) => {
      state.transform = event.transform;
      root.attr("transform", state.transform);
      updateMinimapViewport?.(state.transform);
    });

  svg.call(zoom);
  svg.on("wheel.zoom", null);

  const positioned = positionEvents(events);
  renderTerritories({ terrainGroup, labelGroup });
  renderTimeMarkers({ markerGroup, events: positioned, state, onSelect, tooltip });
  renderYearAnchors({ yearGroup, events: positioned });
  renderEvents({ eventGroup, events: positioned, tooltip, state, onSelect });

  const updateMinimapViewport = onPositioned?.({
    events: positioned,
    paths,
    viewBox: VIEWBOX,
    transform: state.transform
  });

  function update(nextState = {}) {
    if (nextState.activeCycles) state.activeCycles = nextState.activeCycles;
    if (nextState.activeTypes) state.activeTypes = nextState.activeTypes;
    if (typeof nextState.query === "string") state.query = nextState.query;
    if ("selectedId" in nextState) state.selectedId = nextState.selectedId;
    applyEventStates(eventGroup, state);
  }

  function zoomBy(factor) {
    svg.transition().duration(220).call(zoom.scaleBy, factor);
  }

  function resetZoom() {
    svg.transition().duration(260).call(zoom.transform, d3.zoomIdentity);
  }

  update();

  return {
    events: positioned,
    eventTypes,
    cycles,
    update,
    zoomIn: () => zoomBy(1.35),
    zoomOut: () => zoomBy(0.74),
    resetZoom
  };
}

function normalizeEvents(events) {
  return events
    .map((event, index) => {
      const eventType = normalizeEventType(event.event_type);
      return {
        ...event,
        event_type: eventType,
        id: event.id || `evento-${String(index + 1).padStart(3, "0")}`,
        source: Array.isArray(event.source) ? event.source : [],
        highlight: Boolean(event.highlight),
        _date: new Date(event.date_sort || `${event.year || 1993}-01-01`),
        _searchText: [
          event.title,
          event.description,
          event.event_subtype,
          eventType,
          ...(Array.isArray(event.source) ? event.source.map((source) => `${source.label} ${source.url}`) : [])
        ]
          .join(" ")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
      };
    })
    .sort((a, b) => a._date - b._date || a.title.localeCompare(b.title, "pt-BR"));
}

function normalizeEventType(type = "") {
  const normalized = String(type).normalize("NFC");
  const aliases = new Map([
    ["AÃ§Ã£o de movimento social", "Ação de movimento social"],
    ["AÃ§Ã£o de universidade", "Ação de universidade"],
    ["AÃ§Ã£o de movimento social e universidade", "Ação de movimento social e universidade"],
    ["AÃ§Ã£o relativa Ã  legislaÃ§Ã£o", "Ação relativa à legislação"],
    ["AÃ§Ã£o relativa a polÃ­ticas pÃºblicas federais", "Ação relativa a políticas públicas federais"]
  ]);
  return aliases.get(normalized) || normalized;
}

function positionEvents(events) {
  const visibleEvents = events.filter(isTimelineEvent);
  const byYear = d3.group(visibleEvents, (event) => event.year);
  const counters = new Map();

  return events.map((event) => {
    const anchor = YEAR_ANCHORS[event.year] || estimateAnchor(event.year);
    const yearEvents = byYear.get(event.year) || [];
    const index = counters.get(event.year) || 0;
    if (isTimelineEvent(event)) counters.set(event.year, index + 1);
    const offset = eventOffset({
      event,
      index,
      count: yearEvents.length,
      pathId: anchor.pathId
    });
    const x = clamp(anchor.x + offset.x, 54, VIEWBOX.width - 64);
    const y = clamp(anchor.y + offset.y, 70, AXIS_Y - 42);

    return {
      ...event,
      _baseX: anchor.x,
      _baseY: anchor.y,
      _pathId: anchor.pathId,
      _x: x,
      _y: y,
      _progress: anchor.x / VIEWBOX.width
    };
  });
}

function isTimelineEvent(event) {
  return event.event_type !== "Contexto";
}

function estimateAnchor(year) {
  const numericYear = Number(year) || 1993;
  const knownYears = Object.keys(YEAR_ANCHORS).map(Number).sort((a, b) => a - b);
  const lower = d3.max(knownYears.filter((item) => item <= numericYear)) || knownYears[0];
  const upper = d3.min(knownYears.filter((item) => item >= numericYear)) || knownYears.at(-1);
  if (lower === upper) return YEAR_ANCHORS[lower];
  const start = YEAR_ANCHORS[lower];
  const end = YEAR_ANCHORS[upper];
  const t = (numericYear - lower) / (upper - lower);
  return {
    x: start.x + (end.x - start.x) * t,
    y: start.y + (end.y - start.y) * t,
    pathId: numericYear < 2016 ? "upper" : "lower"
  };
}

function eventOffset({ event, index, count, pathId }) {
  if (event.highlight) {
    return pathId === "lower" ? { x: 0, y: -54 } : { x: 0, y: -42 };
  }

  const [baseX, baseY] = CLUSTER_OFFSETS[index % CLUSTER_OFFSETS.length];
  const ring = Math.floor(index / CLUSTER_OFFSETS.length);
  const direction = pathId === "lower" ? 1 : -1;
  const crowd = Math.max(0, count - 4) * 1.6;
  return {
    x: baseX + ring * 10 * (index % 2 === 0 ? -1 : 1),
    y: baseY + ring * 12 * direction + crowd
  };
}

function renderTerritories({ terrainGroup, labelGroup }) {
  Object.entries(cycles).forEach(([id, cycle]) => {
    const territory = TERRITORIES[id];
    terrainGroup
      .append("image")
      .attr("class", `cycle-territory cycle-territory-${id}`)
      .attr("href", cycle.texture)
      .attr("x", territory.x)
      .attr("y", territory.y)
      .attr("width", territory.width)
      .attr("height", territory.height)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .attr("opacity", territory.opacity);

    const labelConfig = CYCLE_LABELS[id];
    const label = labelGroup
      .append("g")
      .attr("class", `cycle-label-block cycle-label-${id}`)
      .attr("transform", `translate(${labelConfig.x}, ${labelConfig.y})`)
      .style("--cycle-label-color", cycle.color);

    label
      .append("image")
      .attr("href", cycle.labelTexture)
      .attr("x", -labelConfig.w / 2)
      .attr("y", -labelConfig.h / 2)
      .attr("width", labelConfig.w)
      .attr("height", labelConfig.h)
      .attr("preserveAspectRatio", "xMidYMid meet");

    const title = label.append("text").attr("class", "cycle-label").attr("text-anchor", "middle");
    labelConfig.lines.forEach((text, index) => {
      title.append("tspan").attr("x", 0).attr("dy", index === 0 ? -28 : 26).text(text);
    });
    label
      .append("text")
      .attr("class", "cycle-period")
      .attr("text-anchor", "middle")
      .attr("y", 82)
      .text(`(${cycle.period})`);
  });
}

function renderTimeMarkers({ markerGroup, events, state, onSelect, tooltip }) {
  const contextByYear = new Map(events.filter((event) => event.event_type === "Contexto").map((event) => [event.year, event]));
  const marker = markerGroup
    .selectAll(".time-marker")
    .data(FEATURE_MARKERS.map((markerData) => ({ ...markerData, contextEvent: contextByYear.get(markerData.year) })))
    .join("g")
    .attr("class", "time-marker")
    .attr("transform", (markerData) => `translate(${YEAR_ANCHORS[markerData.year].x}, 0)`)
    .style("--event-color", (markerData) => cycles[markerData.cycleId].color);

  marker
    .append("line")
    .attr("class", "time-marker-line")
    .attr("y1", (markerData) => YEAR_ANCHORS[markerData.year].y + 30)
    .attr("y2", AXIS_Y);
  marker.append("circle").attr("class", "time-marker-dot").attr("cy", AXIS_Y).attr("r", 3);
  const plus = marker
    .append("g")
    .attr("class", "context-plus")
    .attr("transform", (markerData) => `translate(${markerData.dx || 8}, ${AXIS_Y - 22})`)
    .attr("tabindex", (markerData) => (markerData.contextEvent ? 0 : null))
    .attr("role", (markerData) => (markerData.contextEvent ? "button" : null))
    .attr("aria-label", (markerData) => markerData.contextEvent ? `Abrir contexto: ${markerData.contextEvent.title}` : null);
  plus.append("circle").attr("r", 7);
  plus.append("text").attr("dy", "0.34em").text("+");
  plus
    .filter((markerData) => markerData.contextEvent)
    .on("mouseenter", (event, markerData) => showTooltip(tooltip, event, markerData.contextEvent))
    .on("mousemove", (event, markerData) => showTooltip(tooltip, event, markerData.contextEvent))
    .on("mouseleave", () => hideTooltip(tooltip))
    .on("focus", (event, markerData) => showTooltip(tooltip, event, markerData.contextEvent))
    .on("blur", () => hideTooltip(tooltip))
    .on("click", (event, markerData) => {
      state.selectedId = markerData.contextEvent.id;
      onSelect?.(markerData.contextEvent);
    })
    .on("keydown", (event, markerData) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        state.selectedId = markerData.contextEvent.id;
        onSelect?.(markerData.contextEvent);
      }
    });
  marker
    .append("text")
    .attr("class", "time-marker-label")
    .attr("y", (markerData) => markerData.labelY || AXIS_Y - 78)
    .attr("text-anchor", (markerData) => markerData.anchor || "start")
    .selectAll("tspan")
    .data((markerData) => markerData.label.split("\n"))
    .join("tspan")
    .attr("x", function () {
      return d3.select(this.parentNode).datum().dx || 8;
    })
    .attr("dy", (line, index) => (index === 0 ? 0 : 17))
    .text((line) => line);
  marker.append("text").attr("class", "time-marker-year").attr("y", AXIS_Y + 26).text((markerData) => markerData.year);
}

function renderYearAnchors({ yearGroup, events }) {
  const anchors = d3
    .rollups(events.filter(isTimelineEvent), (items) => items, (event) => event.year)
    .map(([year, items]) => {
      const dominantCycle = d3.greatest(
        d3.rollups(items, (cycleItems) => cycleItems.length, (event) => event.cycle_id),
        (entry) => entry[1]
      )?.[0];
      const anchor = YEAR_ANCHORS[year] || estimateAnchor(year);
      return {
        year,
        cycleId: dominantCycle,
        x: anchor.x,
        y: anchor.y,
        color: cycles[dominantCycle]?.color || "#777"
      };
    });

  const anchor = yearGroup
    .selectAll(".year-anchor")
    .data(anchors, (anchorData) => anchorData.year)
    .join("g")
    .attr("class", "year-anchor")
    .attr("transform", (anchorData) => `translate(${anchorData.x}, ${anchorData.y})`)
    .style("--year-color", (anchorData) => anchorData.color);

  anchor.append("circle").attr("r", 15);
  anchor.append("text").attr("dy", "0.34em").text((anchorData) => anchorData.year);
}

function renderEvents({ eventGroup, events, tooltip, state, onSelect }) {
  const node = eventGroup
    .selectAll(".event-node")
    .data(events.filter(isTimelineEvent), (event) => event.id)
    .join("g")
    .attr("class", (event) => `event-node ${event.highlight ? "is-highlight" : ""}`)
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr(
      "aria-label",
      (event) => `${event.date_label}. ${event.title}. ${eventTypes[event.event_type]?.label || event.event_type}.`
    )
    .attr("data-id", (event) => event.id)
    .style("--event-color", (event) => cycles[event.cycle_id]?.color || "#77716A")
    .attr("transform", (event) => `translate(${event._x}, ${event._y})`);

  node
    .append("line")
    .attr("class", "connector")
    .attr("x1", 0)
    .attr("y1", 0)
    .attr("x2", (event) => event._baseX - event._x)
    .attr("y2", (event) => event._baseY - event._y);

  node.append("circle").attr("class", "event-ring").attr("r", (event) => (event.highlight ? 14 : 8));
  node.each(function (event) {
    renderAssetIcon(d3.select(this), event);
  });
  node.append("circle").attr("class", "event-hit").attr("r", 24);

  node
    .on("mouseenter", (event, datum) => showTooltip(tooltip, event, datum))
    .on("mousemove", (event, datum) => showTooltip(tooltip, event, datum))
    .on("mouseleave", () => hideTooltip(tooltip))
    .on("focus", (event, datum) => showTooltip(tooltip, event, datum))
    .on("blur", () => hideTooltip(tooltip))
    .on("click", (event, datum) => {
      state.selectedId = datum.id;
      applyEventStates(eventGroup, state);
      onSelect?.(datum);
    })
    .on("keydown", (event, datum) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        state.selectedId = datum.id;
        applyEventStates(eventGroup, state);
        onSelect?.(datum);
      }
    });
}

function createIconMasks(defs) {
  Object.values(eventTypes).forEach((config) => {
    if (!config.icon || config.icon === "context") return;
    const mask = defs
      .append("mask")
      .attr("id", `icon-mask-${config.icon}`)
      .attr("maskUnits", "userSpaceOnUse")
      .attr("x", 0)
      .attr("y", 0)
      .attr("width", 40)
      .attr("height", 40)
      .attr("mask-type", "luminance");

    mask.append("rect").attr("width", 40).attr("height", 40).attr("fill", "black");
    mask
      .append("image")
      .attr("href", config.iconPath)
      .attr("x", 0)
      .attr("y", 0)
      .attr("width", 40)
      .attr("height", 40)
      .attr("preserveAspectRatio", "xMidYMid meet");
  });
}

function renderAssetIcon(node, event) {
  const config = eventTypes[event.event_type];
  if (!config?.icon || config.icon === "context") return;
  const size = event.highlight ? 30 : 19;

  node
    .append("image")
    .attr("class", "event-asset-icon")
    .attr("href", config.iconPath)
    .attr("x", -size / 2)
    .attr("y", -size / 2)
    .attr("width", size)
    .attr("height", size)
    .attr("preserveAspectRatio", "xMidYMid meet");
}

function renderInlineIcon(node, event) {
  const iconType = eventTypes[event.event_type]?.icon || "context";
  const scale = event.highlight ? 1 : 0.68;
  const icon = node
    .append("g")
    .attr("class", `event-symbol event-symbol-${iconType}`)
    .attr("transform", `scale(${scale})`);

  if (iconType === "university") {
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M-10 -8H-3C-1 -8 0 -7 0 -5V9C-2 7.5 -5 7 -10 7Z");
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M10 -8H3C1 -8 0 -7 0 -5V9C2 7.5 5 7 10 7Z");
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M0 -5V9");
    return;
  }

  if (iconType === "law") {
    icon
      .append("rect")
      .attr("class", "event-symbol-fill")
      .attr("x", -7)
      .attr("y", -9)
      .attr("width", 12)
      .attr("height", 5)
      .attr("rx", 1.2)
      .attr("transform", "rotate(-42)");
    icon
      .append("rect")
      .attr("class", "event-symbol-fill")
      .attr("x", -2)
      .attr("y", -4)
      .attr("width", 4)
      .attr("height", 15)
      .attr("rx", 1)
      .attr("transform", "rotate(-42)");
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M-8 9H9");
    return;
  }

  if (iconType === "policy") {
    icon.append("rect").attr("class", "event-symbol-fill").attr("x", -10).attr("y", -2).attr("width", 20).attr("height", 12).attr("rx", 1.4);
    icon.append("rect").attr("class", "event-symbol-fill").attr("x", -4).attr("y", -9).attr("width", 8).attr("height", 7).attr("rx", 1);
    [-6, 0, 6].forEach((x) => {
      icon.append("rect").attr("class", "event-symbol-cutout").attr("x", x - 1.1).attr("y", 1).attr("width", 2.2).attr("height", 2.2);
      icon.append("rect").attr("class", "event-symbol-cutout").attr("x", x - 1.1).attr("y", 6).attr("width", 2.2).attr("height", 2.2);
    });
    return;
  }

  if (iconType === "movement-university") {
    drawFist(icon.append("g").attr("transform", "translate(-5, 0) scale(0.72)"));
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M0 -7H7C8.6 -7 9 -6.2 9 -5V8C7 7 4 7 0 8Z");
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M0 -5V8");
    return;
  }

  if (iconType === "context") {
    icon.append("path").attr("class", "event-symbol-stroke").attr("d", "M0 -9V9M-9 0H9");
    return;
  }

  drawFist(icon);
}

function drawFist(icon) {
  [-7, -3, 1].forEach((x, index) => {
    icon
      .append("rect")
      .attr("class", "event-symbol-fill")
      .attr("x", x)
      .attr("y", -8 + index)
      .attr("width", 4)
      .attr("height", 10)
      .attr("rx", 1.6);
  });
  icon.append("rect").attr("class", "event-symbol-fill").attr("x", 5).attr("y", -5).attr("width", 4).attr("height", 8).attr("rx", 1.6);
  icon.append("rect").attr("class", "event-symbol-fill").attr("x", -6).attr("y", 0).attr("width", 13).attr("height", 9).attr("rx", 2.4);
  icon.append("rect").attr("class", "event-symbol-fill").attr("x", -3).attr("y", 8).attr("width", 7).attr("height", 4).attr("rx", 1.4);
}

function applyEventStates(eventGroup, state) {
  const query = state.query
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

  eventGroup.selectAll(".event-node").each(function (event) {
    const cycleMatch = !state.activeCycles.size || state.activeCycles.has(event.cycle_id);
    const typeMatch = !state.activeTypes.size || state.activeTypes.has(event.event_type);
    const queryMatch = !query || event._searchText.includes(query);
    const selected = state.selectedId === event.id;
    d3.select(this)
      .classed("is-dimmed", !(cycleMatch && typeMatch && queryMatch))
      .classed("is-selected", selected)
      .attr("aria-pressed", selected ? "true" : "false");
  });
}

function showTooltip(tooltip, pointerEvent, event) {
  if (!tooltip) return;
  const type = eventTypes[event.event_type]?.label || event.event_type;
  tooltip.hidden = false;
  tooltip.innerHTML = `<small>${escapeHtml(event.date_label)}</small><strong>${escapeHtml(event.title)}</strong><small>${escapeHtml(type)}</small>`;
  const x = pointerEvent.clientX + 14;
  const y = pointerEvent.clientY + 14;
  tooltip.style.left = `${Math.min(window.innerWidth - 300, x)}px`;
  tooltip.style.top = `${Math.min(window.innerHeight - 120, y)}px`;
}

function hideTooltip(tooltip) {
  if (tooltip) tooltip.hidden = true;
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
