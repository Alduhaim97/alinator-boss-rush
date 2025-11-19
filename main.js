const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    icon: path.join(__dirname, "assets/icon.png"), // لو ما عندك سكّره
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  win.loadFile('index.html');
}

// نتاكد أن Electron جاهز قبل فتح النافذة
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// نسكّر التطبيق لما كل النوافذ تتسكر (ما عدا macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
