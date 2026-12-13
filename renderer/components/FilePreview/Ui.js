import { DomQuery } from '../../utility/utilities.js';
import { Controller } from './Controller.js';

const Ui = {
  showFilePreviewContainer(id, state) {
    const panel =  DomQuery.getElement(`user-prompt-${id}`);

    panel.style.borderTop = state === true ? 'none' : '';
    panel.style.borderRadius = state === true ? '0' : '';
    DomQuery.showElement(`chat-file-container-${id}`, state);
  },

  showPreviewModal(state) {
    DomQuery.toggleVisibility('display-selected-files', state);
    DomQuery.showElement('display-selected-files', state);
  },

  clearFilePreviewContent() {
    DomQuery.updateInnerHTML('expand-uploaded-contents', '');
  },

  removeFilePreviewButton(fullTabID) {
    const id = StringUtils.getRawID(fullTabID);
    DomQuery.removeElement(`file-preview-${id}`);
  },

  convertHTMLToDOM(buttonHTML) {
    return DomQuery.htmlTemplateToDOM(buttonHTML).firstElementChild;
  },

  addButtonToFileContainer(id, buttonHTML) {
    const dom = Ui.convertHTMLToDOM(buttonHTML);
    DomQuery.appendChild(`chat-file-container-${id}`, dom);
  },

  addCloseButton(id, buttonHTML) {
    const dom = Ui.convertHTMLToDOM(buttonHTML);
    DomQuery.appendChild(`file-preview-${id}`, dom);
  },

  destroyFilePreviewContainer(fullTabID) {
    const id = StringUtils.getRawID(fullTabID);
    const container = DomQuery.getElement(`chat-file-container-${id}`);
    const allAttachedFiles = container.querySelectorAll('.chat-file-item');

    if (allAttachedFiles) {
      Controller.abort(id);
      Array.from(allAttachedFiles).forEach(el => el.remove());

      this.showFilePreviewContainer(id, false);
    }
  },
}
