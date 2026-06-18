import { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage, screen } from 'electron'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.js
// │
process.env.APP_ROOT = path.join(__dirname, '..')

export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let mainWindow: BrowserWindow | null = null
let orbWindow: BrowserWindow | null = null
let compactWindow: BrowserWindow | null = null
let tray: Tray | null = null

function createTray() {
  const icon = nativeImage.createEmpty() // Placeholder, you might want to add a real icon later
  tray = new Tray(icon)
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open Copi', click: () => showMainWindow() },
    { label: 'Show Orb', click: () => showOrbWindow() },
    { label: 'Settings', click: () => {
      showMainWindow();
      mainWindow?.webContents.send('navigate', '/settings');
    }},
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() }
  ])
  tray.setToolTip('Copi')
  tray.setContextMenu(contextMenu)
}

function createOrbWindow() {
  orbWindow = new BrowserWindow({
    width: 80,
    height: 80,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  orbWindow.setAlwaysOnTop(true, 'screen-saver')

  if (VITE_DEV_SERVER_URL) {
    orbWindow.loadURL(`${VITE_DEV_SERVER_URL}#orb`)
  } else {
    orbWindow.loadFile(path.join(RENDERER_DIST, 'index.html'), { hash: 'orb' })
  }
}

function createCompactWindow() {
  compactWindow = new BrowserWindow({
    width: 380,
    height: 550,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    show: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  compactWindow.setAlwaysOnTop(true, 'screen-saver')

  if (VITE_DEV_SERVER_URL) {
    compactWindow.loadURL(`${VITE_DEV_SERVER_URL}#compact`)
  } else {
    compactWindow.loadFile(path.join(RENDERER_DIST, 'index.html'), { hash: 'compact' })
  }
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    backgroundColor: '#0B0F14',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  if (VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

function showMainWindow() {
  if (!mainWindow) createMainWindow();
  mainWindow?.show();
  mainWindow?.focus();
}

function showOrbWindow() {
  if (!orbWindow) createOrbWindow();
  orbWindow?.show();
}

app.whenReady().then(() => {
  createTray();
  createOrbWindow();
  createCompactWindow();
  createMainWindow();

  // For the prototype, we might start with the Setup Wizard in the main window
  mainWindow?.show();
})

ipcMain.on('open-compact', () => {
  if (orbWindow && compactWindow) {
    const orbBounds = orbWindow.getBounds();
    compactWindow.setPosition(orbBounds.x - 270, orbBounds.y - 420);
    compactWindow.show();
    orbWindow.hide();
  }
})

ipcMain.on('close-compact', () => {
  compactWindow?.hide();
  orbWindow?.show();
})

ipcMain.on('expand-to-full', () => {
  compactWindow?.hide();
  showMainWindow();
})

ipcMain.on('minimize-to-orb', () => {
  mainWindow?.hide();
  orbWindow?.show();
})

ipcMain.on('close-app', () => {
  mainWindow?.hide();
})

ipcMain.on('minimize-app', () => {
  mainWindow?.minimize();
})

ipcMain.on('maximize-app', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow?.maximize();
  }
})
