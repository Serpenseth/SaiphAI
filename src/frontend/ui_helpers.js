import {
  htmlTemplateToDOM,
  appendChild,
  getElement
} from "./dom_query.js";

function createModal(htmlTemplate) {
  const html = htmlTemplateToDOM(htmlTemplate);
  appendChild(getElement("modal-content"), html);
}

function populateSelector(selectorElement, models, selectedModel) {
  const options = models
    .filter(m => {
      return !m.name.toLowerCase().includes('embed');
    })
    .map(m => {
      const s = document.createElement('option');
      s.value = m.name;
      s.textContent = m.name;

      if (m.name === selectedModel) {
        s.selected = true;
      }

      return s;
    });
  getElement(selectorElement).replaceChildren(...options);
}

export { createModal, populateSelector };
