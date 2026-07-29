export function createMobileList({ root, navRoot, cycles, eventTypes }) {
  let events = [];
  let filterState = {
    activeCycles: new Set(),
    activeTypes: new Set(),
    query: ""
  };

  function render(nextEvents) {
    events = nextEvents;
    root.replaceChildren();
    navRoot.replaceChildren();

    Object.entries(cycles).forEach(([cycleId, cycle]) => {
      const sectionEvents = events.filter((event) => event.cycle_id === cycleId);
      if (!sectionEvents.length) return;

      const link = document.createElement("a");
      link.href = `#mobile-${cycleId}`;
      link.textContent = cycle.period;
      navRoot.append(link);

      const section = document.createElement("section");
      section.className = "mobile-cycle";
      section.id = `mobile-${cycleId}`;
      section.style.setProperty("--cycle-color", cycle.color);

      const title = document.createElement("h2");
      title.textContent = cycle.title;
      const period = document.createElement("p");
      period.className = "mobile-cycle-period";
      period.textContent = cycle.period;
      section.append(title, period);

      sectionEvents.forEach((event) => section.append(createCard(event, eventTypes)));
      root.append(section);
    });

    update(filterState);
  }

  function update(nextState) {
    filterState = nextState;
    const query = nextState.query
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

    root.querySelectorAll(".mobile-event").forEach((card) => {
      const event = events.find((item) => item.id === card.dataset.id);
      const cycleMatch = !nextState.activeCycles.size || nextState.activeCycles.has(event.cycle_id);
      const typeMatch = !nextState.activeTypes.size || nextState.activeTypes.has(event.event_type);
      const queryMatch = !query || event._searchText.includes(query);
      card.classList.toggle("is-dimmed", !(cycleMatch && typeMatch && queryMatch));
    });
  }

  return { render, update };
}

function createCard(event, eventTypes) {
  const details = document.createElement("details");
  details.className = "mobile-event";
  details.dataset.id = event.id;

  const summary = document.createElement("summary");
  const dot = document.createElement("span");
  dot.className = "mobile-dot";
  dot.style.setProperty("--event-color", eventTypes[event.event_type]?.color || "#777");
  dot.setAttribute("aria-hidden", "true");
  const icon = document.createElement("img");
  icon.src = eventTypes[event.event_type]?.iconPath || eventTypes.Contexto.iconPath;
  icon.alt = "";
  dot.append(icon);

  const text = document.createElement("span");
  const date = document.createElement("span");
  date.className = "mobile-date";
  date.textContent = event.date_label;
  const title = document.createElement("span");
  title.className = "mobile-title";
  title.textContent = event.title;
  text.append(date, title);
  summary.append(dot, text);

  const body = document.createElement("div");
  body.className = "mobile-event-body";
  const meta = document.createElement("p");
  meta.textContent = `${event.event_type}${event.event_subtype ? ` | ${event.event_subtype}` : ""}`;
  const description = document.createElement("p");
  description.textContent = event.description || "Descricao nao informada.";
  body.append(meta, description);

  if (event.source?.length) {
    const list = document.createElement("ul");
    event.source.forEach((source, index) => {
      const item = document.createElement("li");
      if (!source.url) {
        item.textContent = source.label || `Fonte ${index + 1}`;
        list.append(item);
        return;
      }
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = source.label || `Fonte ${index + 1}`;
      item.append(link);
      list.append(item);
    });
    body.append(list);
  }

  details.append(summary, body);
  return details;
}
