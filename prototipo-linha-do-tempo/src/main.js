import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/timeline.css";
import "./styles/responsive.css";

import { createEventPanel } from "./components/event-panel.js";
import { createFilters } from "./components/filters.js";
import { createMinimap } from "./components/minimap.js";
import { createMobileList } from "./components/mobile-list.js";
import { createTimeline, cycles, eventTypes, loadTimelineData } from "./components/timeline.js";

const timelineStage = document.querySelector("#timeline-stage");
const tooltip = document.querySelector("[data-tooltip]");
const panelRoot = document.querySelector("[data-event-panel]");
const countRoot = document.querySelector("[data-event-count]");
const minimapRoot = document.querySelector("[data-minimap]");

let timelineApi;

init().catch((error) => {
  console.error(error);
  timelineStage.innerHTML = "<p class=\"load-error\">Nao foi possivel carregar a linha do tempo.</p>";
});

async function init() {
  const data = await loadTimelineData();
  countRoot.textContent = data.length;

  const eventPanel = createEventPanel({
    root: panelRoot,
    onClose: () => timelineApi?.update({ selectedId: null })
  });

  const minimapFactory = createMinimap({ container: minimapRoot, eventTypes });
  const mobileList = createMobileList({
    root: document.querySelector("[data-mobile-list]"),
    navRoot: document.querySelector("[data-mobile-cycle-nav]"),
    cycles,
    eventTypes
  });

  timelineApi = await createTimeline({
    container: timelineStage,
    tooltip,
    initialEvents: data,
    onSelect: (event) => eventPanel.open(event),
    onPositioned: (minimapData) => minimapFactory(minimapData)
  });

  mobileList.render(timelineApi.events);

  createFilters({
    cycles,
    eventTypes,
    onChange: (nextState) => {
      timelineApi.update(nextState);
      mobileList.update(nextState);
    }
  });

  document.querySelector("[data-zoom-in]").addEventListener("click", () => timelineApi.zoomIn());
  document.querySelector("[data-zoom-out]").addEventListener("click", () => timelineApi.zoomOut());
  document.querySelector("[data-zoom-reset]").addEventListener("click", () => timelineApi.resetZoom());
}
