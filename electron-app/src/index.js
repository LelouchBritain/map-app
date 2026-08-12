const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("node:path");
const fs = require("fs/promises");
const FileService = require("./services/FileService");
require("./services/appMenu");

const fileService = new FileService();

if (require("electron-squirrel-startup")) {
  app.quit();
}

let mainWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    show: false,
    // icon: path.join(__dirname, "build/icon.png"),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });
  mainWindow.maximize();

  mainWindow.loadFile(path.join(__dirname, "index.html"));
  // mainWindow.loadURL("http://localhost:5173");

  // DevTools (очень помогает)
  // mainWindow.webContents.openDevTools();
};

app.whenReady().then(() => {
  ipcMain.handle("ping", () => "pong");
  fileService.register();
  createWindow();
  ipcMain.on("menu:setVisible", (_, visible) => {
    mainWindow.setMenuBarVisibility(visible);
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
