const { contextBridge, ipcRenderer } = require("electron");

// Ollama
contextBridge.exposeInMainWorld("ollamaAPI", {
  sendChat: (message, model) => ipcRenderer.invoke("send-chat", message, model),
  supportsVision: (model) => ipcRenderer.invoke("supports-vision", model),
  isLoggedIn: () => ipcRenderer.invoke("is-logged-in-to-ollama"),
  getModels: () => ipcRenderer.invoke("get-ollama-models"),

  downloadModel: (model) => ipcRenderer.invoke('download-ollama-model', model),
  onDLModelProgress: (callback) => ipcRenderer.on('download-model-progress', (event, data) => callback(data)),
  abortModelDownload: () => ipcRenderer.invoke('abort-ollama-model-dl'),
  removeModelDownloadProgress: (callback) => ipcRenderer.removeListener('download-model-progress', callback),

  launchOllama: () => ipcRenderer.invoke("launch-ollama"),
  onOllamaStdout: (callback) => {
    const listener = (_, text) => callback(text);
    ipcRenderer.on('ollama:stdout', listener);
    return () => ipcRenderer.removeListener('ollama:stdout', listener);
  },
  onOllamaStderr: (callback) => {
    const listener = (_, text) => callback(text);
    ipcRenderer.on('ollama:stderr', listener);
    return () => ipcRenderer.removeListener('ollama:stderr', listener);
  },
  onOllamaError: (callback) => {
    const listener = (_, text) => callback(text);
    ipcRenderer.on('ollama:failure', listener);
    return () => ipcRenderer.removeListener('ollama:failure', listener);
  },
  removeLaunchOllama: () => ipcRenderer.removeAllListeners("launch-ollama"),
});

// OpenAI
contextBridge.exposeInMainWorld("openaiAPI", {
  sendChat: (message, model) => ipcRenderer.invoke("send-openai-chat", message, model),
  isApiKeyValid: (key) => ipcRenderer.invoke("is-openai-key-valid", key),
  getModels: () => ipcRenderer.invoke("get-openai-models"),
});

// Config
contextBridge.exposeInMainWorld("configAPI", {
  readConfig: () => ipcRenderer.invoke("read-config-file"),
  createConfig: () => ipcRenderer.invoke("create-config-file"),
  writeToConfig: (data) => ipcRenderer.invoke("write-to-config-file", data),
});

// Env
contextBridge.exposeInMainWorld("envAPI", {
  create: () => ipcRenderer.invoke("create-env-file"),
  readKey: (key) => ipcRenderer.invoke("read-env-key", key),
  writeKey: (keyName, key) => ipcRenderer.invoke("write-env-key", keyName, key),
  removeKey: (key) => ipcRenderer.invoke("remove-env-env", key),
  isKeyEmpty: (key) => ipcRenderer.invoke("is-env-key-empty", key),
});

// Other
contextBridge.exposeInMainWorld("utilitiesAPI", {
  getPlatform: () => ipcRenderer.invoke("get-platform"),
  createHash: (content) => ipcRenderer.invoke("create-hash", content),
});
