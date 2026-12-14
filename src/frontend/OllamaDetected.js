import { ollamaDetectedHTML } from "./html_templates.js";
import { createModal } from "./ui_helpers.js";
import { registerClickEvent, removeClickEvent } from "./events_handler.js";

import {
  toggleVisibility,
  getElement,
  removeElement,
} from "./dom_query.js";

class OllamaDetected {
  constructor(models) {
    this.models = models;
    this.abortController = new AbortController();
  }

  create() {
    createModal(ollamaDetectedHTML());
    return this;
  }

  show(state) {
    toggleVisibility("ollama-detected", state);
    if (this.models) {
      toggleVisibility("ollama-stats-container", state);
    }
    return this;
  }
}

export { OllamaDetected };


