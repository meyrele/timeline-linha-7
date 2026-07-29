export function createEventPanel({ root, onClose }) {
  renderPlaceholder(root);

  function open(event) {
    root.setAttribute("aria-hidden", "false");
    root.replaceChildren();

    const close = document.createElement("button");
    close.type = "button";
    close.className = "panel-close";
    close.setAttribute("aria-label", "Fechar painel de detalhes");
    close.textContent = "×";
    close.addEventListener("click", closePanel);

    const date = document.createElement("p");
    date.className = "panel-date";
    date.textContent = event.date_label;

    const title = document.createElement("h2");
    title.className = "panel-title";
    title.textContent = event.title;

    const meta = document.createElement("div");
    meta.className = "panel-meta";
    [
      ["Ciclo", `${event.cycle_title} (${event.cycle_period})`],
      ["Tipo", event.event_type],
      ["Subtipo", event.event_subtype || "Nao informado"]
    ].forEach(([label, value]) => {
      const item = document.createElement("span");
      item.innerHTML = `<strong>${label}:</strong> `;
      item.append(document.createTextNode(value));
      meta.append(item);
    });

    const description = document.createElement("p");
    description.className = "panel-description";
    description.textContent = event.description || "Descricao nao informada.";

    root.append(close, date, title, meta);

    if (event.image) {
      const image = document.createElement("img");
      image.className = "panel-image";
      image.src = event.image;
      image.alt = `Imagem relacionada ao evento ${event.title}`;
      root.append(image);
    }

    root.append(description);

    if (event.source?.length) {
      const heading = document.createElement("h3");
      heading.textContent = "Fontes";
      const list = document.createElement("ul");
      list.className = "panel-links";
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
      root.append(heading, list);
    }

    if (event.case_study_url) {
      const caseLink = document.createElement("a");
      caseLink.className = "case-study-link";
      caseLink.href = event.case_study_url;
      caseLink.target = "_blank";
      caseLink.rel = "noreferrer";
      caseLink.textContent = "Abrir estudo de caso";
      root.append(caseLink);
    }

    close.focus();
  }

  function closePanel() {
    renderPlaceholder(root);
    onClose?.();
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && root.getAttribute("aria-hidden") === "false") {
      closePanel();
    }
  });

  return { open, close: closePanel };
}

function renderPlaceholder(root) {
  root.setAttribute("aria-hidden", "true");
  root.replaceChildren();
  const wrapper = document.createElement("div");
  wrapper.className = "panel-placeholder";
  wrapper.innerHTML = "<p>Selecione um ponto da linha do tempo para ler os detalhes do evento.</p>";
  root.append(wrapper);
}
