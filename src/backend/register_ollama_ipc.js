const { ipcMain } = require('electron');
const {
  isLoggedIn,
  sendChat,
  supportsVision,
  getModels,
} = require("./ollama_ipc.js");

module.exports = {
  registerOllamaIpc: () => {
    ipcMain.handle("'is-logged-in-to-ollama", isLoggedIn);
    ipcMain.handle("send-chat", sendChat);
    ipcMain.handle("supports-vision", supportsVision);
    ipcMain.handle("get-ollama-models", getModels);
  },
}
