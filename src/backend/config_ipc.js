const { app } = require('electron');
const path = require('path');
const SETTINGS_FILE = path.join(app.getPath('userData'), 'settings.json');

const { ConfigManager } = require('./ConfigManager.js');

const createConfigFile = async () => {
  const configManager = new ConfigManager(SETTINGS_FILE);
  await configManager.createConfigFile();
}

/**
 *  Reads the settings file.
 *
 *  @returns {Array} user's settings.
*/
const readConfigFile = async () => {
  const configManager = new ConfigManager(SETTINGS_FILE);
  try {
    const config = await configManager.readConfigFile();
    return config;
  }
  catch(_) { return null; }
}

/**
 *  Writes new data to the config file.
 *
 *  @param {Object} data - The setting to write.

 *  @returns {null}
*/
const writeToConfigFile = async (event, data) => {
  const configManager = new ConfigManager(SETTINGS_FILE);
  await configManager.writeToConfigFile(event, data);
}

module.exports = {
  createConfigFile,
  readConfigFile,
  writeToConfigFile,
};
