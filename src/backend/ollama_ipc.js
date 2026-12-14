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

module.exports = {
  isLoggedIn,
  sendChat,
  supportsVision,
  getModels,
};
