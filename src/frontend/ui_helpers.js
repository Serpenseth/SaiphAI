import {
  htmlTemplateToDOM,
  appendChild,
  getElement,
  showElement,
  updateElementText,
  setElementBorder,
} from "./dom_query.js";

function createModal(htmlTemplate) {
  const html = htmlTemplateToDOM(htmlTemplate);
  appendChild(getElement("modal-content"), html);
}

function populateSelector(selectorElement, models, selectedModel) {
  const options = models
    .map(m => {
      const s = document.createElement('option');
      s.value = m.name || m.id;
      s.textContent = m.name || m.id;

      if ((m.name || m.id) === selectedModel) {
        s.selected = true;
      }

      return s;
    });

  getElement(selectorElement).replaceChildren(...options);
}

function setDownloadingState(state, downloadButton, progressTextEl, abortButtonEl, errorElement, error, extraFn) {
  switch(state) {
    case "downloading":
      showElement(abortButtonEl, true, false);
      showElement(progressTextEl, true, false);
      showElement(downloadButton, false, false);
      updateElementText(progressTextEl, "0%");
      break;

    case "error":
      showElement(progressTextEl, false, false);
      showElement(abortButtonEl, false, false);
      showElement(errorElement, true);
      showElement(downloadButton, false, false);
      updateElementText(errorElement, error);
      break;

    case "aborted":
      showElement(progressTextEl, false, false);
      showElement(abortButtonEl, false);
      showElement(downloadButton, true, false);
      break;

    case "success":
      showElement(abortButtonEl, false);
      //showElement(progressTextEl, false, false);
      showElement(downloadButton, false, false);
      updateElementText(progressTextEl, "Download complete");
      extraFn();
      break;
  }
}

function showInputError(errorElement, inputElement, error, extraFn) {
  showElement(errorElement, true);
  updateElementText(errorElement, error);
  setElementBorder(inputElement, "2px solid #C63D3D");
  if (extraFn) { extraFn() };

 setTimeout(() => {
    showElement(errorElement, false);
    setElementBorder(inputElement, '');
  }, 750);
}

export {
  createModal,
  populateSelector,
  setDownloadingState,
  showInputError,
};
