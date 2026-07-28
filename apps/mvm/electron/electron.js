import { app, BrowserWindow, ipcMain, Notification, Menu, powerMonitor } from 'electron';
import isDev from 'electron-is-dev';
import * as path from 'path';
import { fileURLToPath } from 'url';
// import { initDatabase } from './db.js';
// import { gojsLicense } from './gojs.js';
// import { rtspRunner } from './rtsp-stream.js';
// import { configRunner } from './config.js';
let mainWindow;
// let isMinimized = false;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
process.env.OVERLAY_ENABLE = 'false';
// let close = false;
const menuFile = [
  {
    label: 'File',
    submenu: [
      {
        label: 'Exit',
        role: 'quit' // Use the built-in role for quitting the app
      }
    ]
  }
];

const menuView = [
  {
    label: 'View',
    submenu: [
      {
        label: 'Actual Size',
        role: 'resetZoom' // Built-in role for resetting zoom
      },
      {
        label: 'Zoom In',
        role: 'zoomIn' // Built-in role for zooming in
      },
      {
        label: 'Zoom Out',
        role: 'zoomOut' // Built-in role for zooming out
      },
      { type: 'separator' }, // Separator line
      {
        label: 'Toggle Full Screen',
        role: 'togglefullscreen' // Built-in role for toggling fullscreen
      }
    ]
  }
];

const menuDevelop = [
  {
    label: 'Develop',
    submenu: [
      {
        label: 'Reload',
        role: 'reload' // Built-in role for reloading the window
      },
      {
        label: 'Force Reload',
        role: 'forceReload' // Built-in role for force reloading the window
      },
      {
        label: 'Toggle Developer Tools',
        role: 'toggleDevTools' // Built-in role for toggling fullscreen
      }
    ]
  }
];
const mainMenu = isDev ?
  menuFile.concat(menuView).concat(menuDevelop) :
  menuFile.concat(menuView);
const menu = Menu.buildFromTemplate(mainMenu);

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    // titleBarStyle: 'hidden',
    // transparent: true,
    webPreferences: {
      nodeIntegration: true,
      allowFileAccess: true,
      contextIsolation: true,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  Menu.setApplicationMenu(menu);

  mainWindow.maximize();

  try {
    mainWindow.webContents.session.clearCache().then(() => {
      mainWindow.webContents.reloadIgnoringCache(); // Force Reload
      // mainWindow.loadURL(isDev ? `http://localhost:3000` : `file://${path.join(__dirname, '../build/index.html')}`);
      if (!app.isPackaged) {
        // Dev mode → React dev server
        // mainWindow.loadURL(isDev ? `http://localhost:3000` : `file://${path.join(__dirname, '../build/index.html')}`);
        mainWindow.loadURL(`http://localhost:5173`);
      } else {
        // Production → load unpacked build folder
        const indexPath = path.join(
          process.resourcesPath,
          'app.asar.unpacked',
          'build',
          'index.html'
        );
        mainWindow.loadFile(indexPath); // ✅ loadFile handles file:// automatically
      }
    });

    // mainWindow.loadURL(`file://${path.join(__dirname, '../build/index.html')}`);

    ipcMain.on('app-notification-send', (event, message) => {
      const isMinimized = mainWindow.isMinimized();
      const isFocused = mainWindow.isFocused();
      if (isMinimized || !isFocused) {
        showNotification(message);
        // mainWindow.restore();
      }
    });
  } catch (error) {
    console.log('############ APP window error', error);
  }

  mainWindow.on('blur', () => {
    // isMinimized = true;
  });
  mainWindow.on('minimize', () => {
    // isMinimized = true;
  });
  mainWindow.on('restore', () => {
    // isMinimized = false;
  });

  mainWindow.on('close', () => {
    closeApplication();
  });

  mainWindow.once('ready-to-show', () => {
    // isMinimized = false;
    mainWindow.show();
  });

  mainWindow.once('focus', () => {
    // isMinimized = false;
  });

  mainWindow.once('show', () => {
    // isMinimized = false;
  });

  mainWindow.once('hide', () => {
    // isMinimized = true;
  });

  mainWindow.once('session-end', () => {
    // isMinimized = false;
    closeApplication();
  });
}

powerMonitor.on('shutdown', () => {
  closeApplication();
});

app.whenReady().then(async () => {
  app.setAppUserModelId('SIPazon.MvM');
  app.setName('SIPazon_MvM');
  createMainWindow();
  // configRunner();
  // rtspRunner();
  // gojsLicense();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createMainWindow();
  }
});

process.on('uncaughtException', (error) => {
  console.error('❌💀----- Error ----- uncaughtException', error);
});

process.on('unhandledRejection', (reason) => {
  console.error('❌💀----- Error ----- unhandledRejection', reason);
});

app.on('render-process-gone', (event, webContents, details) => {
  console.error('❌💀----- Error ----- render-process-gone', details);
});

app.on('child-process-gone', (event, details) => {
  console.error('❌💀----- Error ----- child-process-gone', details);
});

function closeApplication() {
  // mainWindow.webContents.send('close-app');
  mainWindow.webContents
    .executeJavaScript(
      `
        sessionStorage.removeItem('appToken');
        `
    )
    .then(() => {
      // Handle success
      console.log('localStorage cleared successfully');
    })
    .catch((error) => {
      // Handle error      
      console.error('❌💀----- Error ----- Error clearing localStorage:', error);
    });
}

function showNotification(data) {
  const message = data.data;
  const notification = new Notification({
    title: `MvM Incoming Call`,
    body: `Queue: ${message.queueNumber} > Extension ${message.extension}`
  });

  notification.show();

  notification.on('click', () => {
    // Restore and bring the app window to the foreground
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.focus();
  });
}
