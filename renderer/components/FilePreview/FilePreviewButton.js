const FilePreviewButton = {
  create(id, fileName, fileType) {
    const imgStyles = 'height: 16px; width: 16px; margin-left: 0; margin-right: 5px';

    const imgType = fileType === 'file'
      ? '../assets/text-file.png'
       : '../assets/image-file.png';

    return `
      <button id='file-preview-${id}' class='chat-action chat-file-item'>
        <img style="${imgStyles}" src="${imgType}"></img>
        ${fileName}
      </button>
    `;
  },

  createCloseButton(id) {
    return `
      <button id='close-btn-${id}' class='chat-action preview-file-close'>
        x
      </button>`;
  },
}

export { FilePreviewButton };
