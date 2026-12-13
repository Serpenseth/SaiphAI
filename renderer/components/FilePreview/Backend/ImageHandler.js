const ImageHandler = {
  async clean(imagePath) {
    return window.electronAPI.cleanImage(imagePath);
  },

  async isImage(filePath) {
    return window.electronAPI.isImage(filePath);
  },
}

export { ImageHandler };
