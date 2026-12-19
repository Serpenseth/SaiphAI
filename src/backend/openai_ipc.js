const { OpenAiInstance } = require('./OpenAiInstance.js');

/**
 *  Informs if OpenAI api key is valid or not.
 *
 *  @param {string} key - OpenAI API key.
 *
 *  @returns {Array < Object >} true if key is valid, false with error if not.
*/
const isApiKeyValid = async (event, key) => {
  const isValid = await OpenAiInstance.isApiKeyValid(key);
  return isValid;
}

/**
 *  Gets OpenAI models that are available to the user.
 *
 *  @returns {Array < Object >} list of models, or empty list with error.
*/
const getModels = async () => {
  const models = await OpenAiInstance.getAllModels();
  return models;
}

/**
 *  Sends prompt to an OpenAI model.
 *
 *  @param {string} message - The message that the LLM will respond to.
 *  @param {string} selectedModel - Selected OpenAI model to use.
 *
 *  @returns {Array < Object >} list of models, or empty list with error.
*/
const sendChat = async (event, message, selectedModel) => {
  const response = await OpenAiInstance.sendChat(message, selectedModel);
  return response;
}

module.exports = {
  isApiKeyValid,
  getModels,
  sendChat,
};
