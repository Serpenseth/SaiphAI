const { BrowserWindow, shell } = require('electron');
const path = require('node:path');

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1280,
        height: 720,
        backgroundColor: "#141414",
        icon: path.join(path.dirname(__dirname), 'assets', 'icon.ico'),
        webPreferences: {
            preload: path.join(__dirname, 'preload', 'preload.js'),
            devTools: true,
        },
    });
    mainWindow.loadFile(path.join(path.dirname(__dirname), 'frontend', 'index.html'));
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
    //mainWindow.setMenuBarVisibility(false);
    return mainWindow;
}

module.exports = { createWindow };
