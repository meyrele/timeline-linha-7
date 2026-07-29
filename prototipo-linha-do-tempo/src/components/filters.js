export function createFilters({ cycles, eventTypes, onChange }) {
  const state = {
    activeCycles: new Set(),
    activeTypes: new Set(),
    query: ""
  };

  const cycleRoot = document.querySelector("[data-cycle-filters]");
  const typeRoot = document.querySelector("[data-type-filters]");
  const legend = document.querySelector("[data-legend]");
  const search = document.querySelector("#timeline-search");
  const clear = document.querySelector("[data-clear-filters]");
  const mobileToggle = document.querySelector(".mobile-filter-toggle");
  const panel = document.querySelector("#filters-panel");

  renderLegend(legend, cycles, eventTypes);
  renderButtons(cycleRoot, Object.entries(cycles), state.activeCycles, "cycle");
  renderButtons(
    typeRoot,
    Object.entries(eventTypes).filter(([type]) => type !== "Contexto"),
    state.activeTypes,
    "type"
  );

  cycleRoot.addEventListener("click", (event) => handleButtonClick(event, state.activeCycles, notify));
  typeRoot.addEventListener("click", (event) => handleButtonClick(event, state.activeTypes, notify));
  search.addEventListener("input", () => {
    state.query = search.value;
    notify();
  });
  clear.addEventListener("click", () => {
    state.activeCycles.clear();
    state.activeTypes.clear();
    state.query = "";
    search.value = "";
    document.querySelectorAll(".filter-chip").forEach((button) => button.setAttribute("aria-pressed", "false"));
    notify();
  });
  mobileToggle.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("is-open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  function notify() {
    onChange({
      activeCycles: new Set(state.activeCycles),
      activeTypes: new Set(state.activeTypes),
      query: state.query
    });
  }

  notify();
  return state;
}

function renderLegend(root, cycles, eventTypes) {
  root.replaceChildren();

  const cycleLegend = document.createElement("div");
  cycleLegend.className = "legend-block legend-cycles";
  const cycleTitle = document.createElement("h2");
  cycleTitle.textContent = "CICLOS";
  const cycleList = document.createElement("div");
  cycleList.className = "legend-list legend-list-cycles";

  Object.values(cycles).forEach((config) => {
    const item = document.createElement("div");
    item.className = "legend-item";
    item.style.color = config.color;

    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = config.label;

    item.append(dot, label);
    cycleList.append(item);
  });

  cycleLegend.append(cycleTitle, cycleList);

  const typeLegend = document.createElement("div");
  typeLegend.className = "legend-block legend-types";
  const typeTitle = document.createElement("h2");
  typeTitle.textContent = "Tipos de eventos";
  const typeList = document.createElement("div");
  typeList.className = "legend-list legend-list-types";

  Object.entries(eventTypes)
    .filter(([type]) => type !== "Contexto")
    .forEach(([type, config]) => {
      const item = document.createElement("div");
      item.className = "legend-item legend-type-item";

      const iconWrap = document.createElement("span");
      iconWrap.className = "legend-icon-wrap";
      iconWrap.setAttribute("aria-hidden", "true");

      const icon = document.createElement("img");
      icon.className = "legend-icon";
      icon.src = config.iconPath;
      icon.alt = "";

      const label = document.createElement("span");
      label.textContent = config.label || type;

      iconWrap.append(icon);
      item.append(iconWrap, label);
      typeList.append(item);
    });

  typeLegend.append(typeTitle, typeList);
  root.append(cycleLegend, typeLegend);
}

function renderButtons(root, entries, activeSet, kind) {
  const wrapper = document.createElement("div");
  wrapper.className = "filter-options";

  entries.forEach(([key, config]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.dataset.value = key;
    button.setAttribute("aria-pressed", activeSet.has(key) ? "true" : "false");
    button.style.setProperty("--chip-color", config.color || "var(--color-focus)");

    const dot = document.createElement("span");
    dot.className = "chip-dot";
    dot.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = kind === "cycle" ? config.label : config.label;
    button.title = kind === "cycle" ? config.title : key;

    if (kind === "type") {
      const icon = document.createElement("img");
      icon.className = "chip-icon";
      icon.src = config.iconPath;
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      button.append(icon, label);
    } else {
      button.append(dot, label);
    }
    wrapper.append(button);
  });

  root.append(wrapper);
}

function handleButtonClick(event, activeSet, notify) {
  const button = event.target.closest(".filter-chip");
  if (!button) return;
  const value = button.dataset.value;
  if (activeSet.has(value)) {
    activeSet.delete(value);
  } else {
    activeSet.add(value);
  }
  button.setAttribute("aria-pressed", String(activeSet.has(value)));
  notify();
}
