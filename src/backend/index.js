const { app } = require('electron');
const { createWindow } = require("./create_window.js");
const { registerOllamaIpc } = require("./register_ollama_ipc");
const { registerOpenaiIpc } = require("./register_openai_ipc");
const { registerConfigIpc } = require("./register_config_ipc");
const { registerEnvIpc } = require("./register_env_ipc");
const { registerUtilitiesIpc } = require("./register_utilities_ipc");

app.whenReady().then(() => {
  registerOllamaIpc();
  registerOpenaiIpc();
  registerConfigIpc();
  registerEnvIpc();
  registerUtilitiesIpc();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
})
