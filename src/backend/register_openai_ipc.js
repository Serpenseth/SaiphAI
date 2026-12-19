const { ipcMain } = require('electron');
const {
  isApiKeyValid,
  getModels,
  sendChat,
} = require("./openai_ipc.js");

module.exports = {
  registerOpenaiIpc: () => {
    ipcMain.handle("is-openai-key-valid", isApiKeyValid);
    ipcMain.handle("send-openai-chat", sendChat);
    ipcMain.handle("get-openai-models", getModels);
  },
}
