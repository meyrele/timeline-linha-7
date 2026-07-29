import * as d3 from "d3";

export function createMinimap({ container, eventTypes }) {
  const svg = d3
    .select(container)
    .append("svg")
    .attr("viewBox", "0 0 1800 140")
    .attr("role", "img")
    .attr("aria-label", "Mini mapa simplificado da linha do tempo");

  const group = svg.append("g").attr("transform", "translate(0,12) scale(1, 0.14)");
  const viewport = svg
    .append("rect")
    .attr("class", "minimap-viewport")
    .attr("x", 0)
    .attr("y", 8)
    .attr("width", 1800)
    .attr("height", 124)
    .attr("rx", 8);

  return function render({ events, paths }) {
    group
      .selectAll(".minimap-path")
      .data(paths)
      .join("path")
      .attr("class", "minimap-path")
      .attr("d", (path) => path.d);
    group
      .selectAll(".minimap-event")
      .data(events)
      .join("circle")
      .attr("class", "minimap-event")
      .style("color", (event) => eventTypes[event.event_type]?.color || "#777")
      .attr("cx", (event) => event._x)
      .attr("cy", (event) => event._y)
      .attr("r", (event) => (event.highlight ? 9 : 5));

    return (transform) => {
      const width = 1800 / transform.k;
      const x = Math.max(0, Math.min(1800 - width, -transform.x / transform.k));
      viewport.attr("x", x).attr("width", width);
    };
  };
}
