const { app, BrowserWindow, screen, ipcMain } = require('electron');

const Store = require('electron-store');
const store = new Store();

const userDataPath = app.getPath('userData');

const createWindow = () => {
  // Get the primary display's size
  const {width, height} = screen.getPrimaryDisplay().workAreaSize;

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: width,
    height: height,
    autoHideMenuBar: true,
    icon: 'Logo.ico',
    show: false,
    frame: false,
    minWidth: 1500,
    minHeight: 1000,
    icon: "./assets/Logo.ico",
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: true,
      contextIsolation: false,
      autoFill: true,
    },
  });

  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error(`Failed to load the web page: ${errorCode} ${errorDescription}`);
  });

  ipcMain.on('fermer-application', () => {
    mainWindow.close();
  });

  ipcMain.on('minimze-application', () => {
    mainWindow.minimize();
  })

  ipcMain.on('extend-application', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  });

  ipcMain.on('save-credentials', (event, email, password) => {
    store.set('email', email);
    store.set('password', password);
    console.log("Credentials stored", email, password)
  });

  ipcMain.on('get-credentials', (event) => {
    const email = store.get('email');
    const password = store.get('password');
    console.log("Email : ", email, " Password : ", password)
    event.reply('retrieve-credentials', email, password);
  });

  ipcMain.on('reset-credentials', () => {
    store.delete('email');
    store.delete('password');
    console.log("Credentials reset");
});

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);
  mainWindow.on('ready-to-show', mainWindow.show);

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

app.whenReady().then(createWindow)

//app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});


// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
