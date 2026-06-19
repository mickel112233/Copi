const { app, BrowserWindow, ipcMain, Tray, Menu, screen } = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

let mainWindow;
let orbWindow;
let compactWindow;
let tray;

function createOrbWindow() {
  orbWindow = new BrowserWindow({
    width: 80,
    height: 80,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const url = isDev
    ? 'http://localhost:5173?window=orb'
    : `file://${path.join(__dirname, '../dist/index.html?window=orb')}`;

  orbWindow.loadURL(url);
}

function createCompactWindow() {
  compactWindow = new BrowserWindow({
    width: 350,
    height: 500,
    frame: false,
    transparent: true,
    show: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const url = isDev
    ? 'http://localhost:5173?window=compact'
    : `file://${path.join(__dirname, '../dist/index.html?window=compact')}`;

  compactWindow.loadURL(url);
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const url = isDev
    ? 'http://localhost:5173?window=main'
    : `file://${path.join(__dirname, '../dist/index.html?window=main')}`;

  mainWindow.loadURL(url);
}

app.whenReady().then(() => {
  createOrbWindow();
  createCompactWindow();
  createMainWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createOrbWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers
ipcMain.on('expand-orb', () => {
  orbWindow.hide();
  compactWindow.show();
});

ipcMain.on('collapse-compact', () => {
  compactWindow.hide();
  orbWindow.show();
});

ipcMain.on('open-main', () => {
  compactWindow.hide();
  mainWindow.show();
  mainWindow.center();
});

ipcMain.on('close-main', () => {
  mainWindow.hide();
  orbWindow.show();
});
