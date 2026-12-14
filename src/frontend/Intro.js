import { welcomeModalHTML } from "./html_templates.js";
import { createModal } from "./ui_helpers.js";
import { registerClickEvent, removeClickEvent } from "./events_handler.js";
import { toggleVisibility, removeElement } from "./dom_query.js";
import { OllamaDetected } from "./OllamaDetected.js";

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

    new OllamaDetected(models)
      .create()
      .show(true);

    /*
    models ?
      OllamaDetected.show(models)
      : FrameworkSelection.show();
    */

    this._destroy();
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
    removeClickEvent("btn-get-started", this.handleGetStartedClick);
    removeElement("welcome-modal");
    this.abortController.abort();
    this.abortController = null;
  }
}

export { Intro };
