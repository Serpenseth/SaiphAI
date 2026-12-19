const { ipcMain } = require('electron');
const { getPlatform, createHash } = require("./utilities_ipc.js");
const { launchOllama } = require("./launch_process_ipc.js");

module.exports = {
  registerUtilitiesIpc: () => {
    ipcMain.handle('get-platform', getPlatform);
    ipcMain.handle('create-hash', createHash);
    ipcMain.handle("launch-ollama", launchOllama);
  }
}
