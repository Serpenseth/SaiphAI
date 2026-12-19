import { welcomeModalHTML } from "./html_templates.js";
import { createModal } from "./ui_helpers.js";
import { registerClickEvent } from "./events_handler.js";
import { toggleVisibility, showElement, removeElement } from "./dom_query.js";
import { OllamaDetected } from "./OllamaDetected.js";
import { FrameworkSelection } from "./FrameworkSelection.js";

class Intro {
  constructor() {
    this.abortController = new AbortController();
  }

  create() {
    createModal(welcomeModalHTML());
    return this;
  }

  show() {
    toggleVisibility("intro-modals", true);
    toggleVisibility("welcome-modal", true);
    return this;
  }

  async handleGetStartedClick() {
    let models;
    try { models = await window.ollamaAPI.getModels() }
    catch(_) {};

    this._destroy();
    if (models) {
      new OllamaDetected(models)
        .create()
        .setupInputEvent()
        .setupClickEvents()
        .show();
    }
    else {
      new FrameworkSelection()
        .create()
        .setupClickEvents()
        .show();
    }
  }

  setupClickEvents() {
    registerClickEvent(
      "btn-get-started",
      () => this.handleGetStartedClick(),
      this.abortController.signal
    );
    return this;
  }

  _destroy() {
    this.abortController.abort();
    this.abortController = null;
    removeElement("welcome-modal");
  }
}

export { Intro };
