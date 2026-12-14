const { ipcMain } = require('electron');
const {
  createEnvFile,
  readEnvKey,
  writeEnvKey,
  removeEnvKey,
  isKeyEmpty,
} = require("./env_ipc.js");

module.exports = {
  registerEnvIpc: () => {
    ipcMain.handle('create-env-file', createEnvFile);
    ipcMain.handle('read-env-key', readEnvKey);
    ipcMain.handle('write-env-key', writeEnvKey);
    ipcMain.handle('remove-env-env', removeEnvKey);
    ipcMain.handle('is-env-key-empty', isKeyEmpty);
  },
}
