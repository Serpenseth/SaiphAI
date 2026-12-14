const { ipcMain } = require('electron');
const {
  createConfigFile,
  readConfigFile,
  writeToConfigFile,
} = require("./config_ipc.js");

module.exports = {
  registerConfigIpc: () => {
    ipcMain.handle('create-config-file', createConfigFile);
    ipcMain.handle('read-config-file', readConfigFile);
    ipcMain.handle('write-to-config-file', writeToConfigFile);
  },
}
