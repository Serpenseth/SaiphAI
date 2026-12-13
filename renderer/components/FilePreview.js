import {
  StringUtils,
  DomQuery,
  MarkdownParser,
  UuidGenerator
} from '../utility/utilities.js';

import { FileHandler } from './FilePreview/Backend/FileHandler.js';
import { ImageHandler } from './FilePreview/Backend/ImageHandler.js';

import { PathUtils } from './FilePreview/PathUtils.js';
import { PreviewModal } from './FilePreview/PreviewModal.js';
import { FilePreviewButton } from './FilePreview/FilePreviewButton.js';
import { imageURLHandler } from './FilePreview/imageURLHandler.js';
import { Ui } from './FilePreview/Ui.js';

const TimeoutHandler = {
  showTimeout: null,
  hideTimeout: null,

  setShowTimeout(timeout) {
    TimeoutHandler.showTimeout = timeout;
  },

  setHideTimeout(timeout) {
    TimeoutHandler.hideTimeout = timeout;
  },

  clearShowTimeout() {
    clearTimeout(TimeoutHandler.showTimeout);
    TimeoutHandler.showTimeout = null;
  },

  clearHideTimeout() {
    clearTimeout(TimeoutHandler.hideTimeout);
    TimeoutHandler.hideTimeout = null;
  },
}


const FilePreviewData = {
  fileData: new Map(),
  fileCount: 0,

  // data = htmlContent, fileType, fileContents
  set(id, data) {
    FilePreviewData.fileData.set(id, data);
  },

  get(id) {
    return FilePreviewData.fileData.get(id);
  },

  getFileCount() {
    return FilePreviewData.fileCount;
  },

  setFileCount(newCount) {
    FilePreviewData.fileCount = newCount;
  },

  remove(id) {
    FilePreviewData.fileData.delete(id);
  },
}

const HoverHandler = {
  onHover() {
    const timeout = TimeoutHandler.hideTimeout;

    if (timeout) {
      TimeoutHandler.clearHideTimeout();
    }

    if (DomQuery.getElement('display-selected-files').style.display !== 'flex') {
      const sTimeout = TimeoutHandler.showTimeout;

      if (sTimeout)
        TimeoutHandler.clearShowTimeout();

      const showTimeout = setTimeout(() => Ui.showPreviewModal(true), 1000);
      TimeoutHandler.setShowTimeout(showTimeout);
    }
  },

  onHoverLeave() {
    const timeout = TimeoutHandler.showTimeout;

    if (timeout)
      TimeoutHandler.clearShowTimeout();

    const hideTimeout = setTimeout(() => {
      if (!HoverState.get())
        Ui.showPreviewModal(false);
    }, 1000);
  },
}

const Controller = {
  controllerMap: new Map(),

  add(id) {
    this.controllerMap.set(id, new AbortController());
    return this.controllerMap.get(id)
  },

  get(id) {
    return this.controllerMap.get(id);
  },

  abort(id) {
    const c = this.controllerMap.get(id);
    c.abort();
    this.controllerMap.delete(id);
  },
}

const EventHandler = {
  setupButtonEvents(element, abortSignal) {
    const elem = DomQuery.getElement(element);

    // Close event
    elem.addEventListener('click', (e) => {
      const fileItem = e.target.closest('.chat-file-item');
      const closeBtn = e.target.closest('.preview-file-close');

      if (closeBtn) {
        const fileCount = FilePreviewData.getFileCount();
        const count = fileCount - 1;

        FilePreviewData.setFileCount(fileCount - 1);
        FilePreviewData.remove(fileItem.id);
        DomQuery.removeElement(fileItem.id);

        let id = fileItem.id.substring(0, fileItem.id.lastIndexOf('-'));
        id = StringUtils.getRawID(id);

        if (count === 0) {
          Ui.showFilePreviewContainer(id, false);
          // destroy event listeners to prevent memory leaks
          Controller.abort(id);
        }
      }
    }, { signal: abortSignal });

    // Hover event
    elem.addEventListener('mouseover', (e) => {
      if (e.target.closest('.preview-file-close')) {
        TimeoutHandler.clearShowTimeout();
        return;
      }

      const fileItem = e.target.closest('.chat-file-item');

      if (fileItem) {
        const data = FilePreviewData.get(fileItem.id);
        DomQuery.updateInnerHTML('expand-uploaded-contents', '');
        DomQuery.appendChild('expand-uploaded-contents', data.htmlContent);

        HoverHandler.onHover();
      }
    }, { signal: abortSignal });
  },

  setupCloseButtonEvent(element, abortSignal) {
    const elem = DomQuery.getElement(element);
    elem.addEventListener('click', (e) => {
      if (e.target.id === 'close-preview') {
        Ui.showPreviewModal(false);
      }
    }, { signal: abortSignal });
  },
}

/*
    elem.addEventListener('mouseleave', () => {
      HoverHandler.onHoverLeave();
    }, { signal: abortSignal });
    },
  */


  //setupCloseEvent(element, abortSignal) {


  /*
  setupPreviewHoverEvent(previewModalElement, abortSignal) {
    const previewModal = DomQuery.getElement(previewModalElement);

    previewModal.addEventListener('mouseenter', () => {
      HoverState.set(true);
    }, { signal: abortSignal });

    previewModal.addEventListener('mouseleave', () => {
      HoverState.set(false);
      Ui.showPreviewModal(false);
    }, { signal: abortSignal });
  },
}*/


const FilePreviewManager = {
  async init(id, fileData) {
    FilePreviewData.setFileCount(fileData.length);

    fileData.forEach(({ fileName, filePath }) => {
      const fullPath = filePath + fileName;

      ImageHandler.isImage(fullPath).then(fileType => {
        fileType === 'file'
          ? this.initFilePreview(id, fileName, filePath, fileType)
          : this.initImagePreview(id, fileName, filePath, fileType);
      });
    });

    Ui.showFilePreviewContainer(id, true);

    const controller = Controller.add(id);
    EventHandler.setupCloseButtonEvent('display-selected-files', controller.signal);
    //EventHandler.setupPreviewHoverEvent('display-selected-files', controller.signal);
    EventHandler.setupButtonEvents(`chat-file-container-${id}`, controller.signal);
  },

  async initFilePreview(id, fileName, filePath, fileType) {
    let uniqueID = UuidGenerator.generate();
    uniqueID = `${id}-${uniqueID}`;

    const fileButton = FilePreviewButton.create(uniqueID, fileName, fileType);
    Ui.addButtonToFileContainer(id, fileButton);

    let highlighted = null;
    const fullName = filePath + fileName;
    const fileContents =  await FileHandler.readFile(fullName);
    const language = PathUtils.getExt(fileName);

    try {
      highlighted = hljs.highlight(fileContents, { language, ignoreIllegals: true }).value;
    }
    catch (e) {
      highlighted = fileContents
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    const preview = PreviewModal.createFilePreview(language, highlighted);
    FilePreviewData.set(`file-preview-${uniqueID}`, {
      htmlContent: preview,
      fileName: fileName,
      fileType: 'file',
      fileContents: fileContents,
    });

    const closeBtn = FilePreviewButton.createCloseButton(uniqueID);
    Ui.addCloseButton(uniqueID, closeBtn);
  },

  async initImagePreview(id, fileName, filePath, fileType) {
    let uniqueID = UuidGenerator.generate();
    uniqueID = `${id}-${uniqueID}`;

    const fileButton = FilePreviewButton.create(uniqueID, fileName, fileType);
    Ui.addButtonToFileContainer(id, fileButton);

    const fullName = filePath + fileName;
    const img = await ImageHandler.clean(fullName);
    const { url, blob } = imageURLHandler.create(img, fileType);

    const preview = PreviewModal.createImagePreview(url);
    FilePreviewData.set(`file-preview-${uniqueID}`, {
      htmlContent: preview,
      fileName: fileName,
      fileType: fileType,
      fileContents: blob,
    });

    const closeBtn = FilePreviewButton.createCloseButton(uniqueID);
    Ui.addCloseButton(uniqueID, closeBtn);
  },
}

const FilePreview = {
  async init(id, fileData) {
    FilePreviewManager.init(id, fileData);
  },

  getAttachedFileData(id) {
    return FilePreviewData.get(id);
  },

  destroy(fullTabID) {
    Ui.destroyFilePreviewContainer(fullTabID);
  }
}

export { FilePreview };


