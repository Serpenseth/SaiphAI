const { OllamaInstance } = require("./OllamaInstance.js");

const isLoggedIn = async () => {
  return await OllamaInstance.isLoggedIn(model);
}

const sendChat = async (event, message, model) => {
  return await OllamaInstance.sendChat(message, model);
}

const supportsVision = async (event, model) => {
  return await OllamaInstance.supportsVision(model);
}

const getModels = async () => {
  return await OllamaInstance.getInstalledModels();
}

const downloadModel = async (event, modelName) => {
  try {
    await OllamaInstance.pullModel(event, modelName, (progress) => {
      event.sender.send('download-model-progress', progress);
    });
    return { success: true };
  }
  catch (e) {
    return { success: false, error: e };
  }
}

const abortModelDownload = () => {
  OllamaInstance.abortDownload();
}

module.exports = {
  isLoggedIn,
  sendChat,
  supportsVision,
  getModels,
  downloadModel,
  abortModelDownload,
};
