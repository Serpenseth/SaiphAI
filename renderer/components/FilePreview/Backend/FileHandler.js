const FileHandler = {
  async readFile(filePath) {
    return window.electronAPI.readFile(filePath);
  },
}

export { FileHandler };
