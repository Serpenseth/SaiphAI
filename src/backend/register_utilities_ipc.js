const { ipcMain } = require('electron');
const { getPlatform, createHash } = require("./utilities_ipc.js");

module.exports = {
  registerUtilitiesIpc: () => {
    ipcMain.handle('get-platform', getPlatform);
    ipcMain.handle('create-hash', createHash);
  }
}
