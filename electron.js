const { app, BrowserWindow } = require('electron');
const path = require('path');

// Fonction pour créer la fenêtre principale
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  // Charge le fichier HTML généré par Vite
  win.loadFile(path.join(__dirname, 'dist', 'index.html'));

  // Optionnel : pour ouvrir les DevTools automatiquement
  // win.webContents.openDevTools();
}

// Quand Electron est prêt, crée la fenêtre
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quitter l’application quand toutes les fenêtres sont fermées (sauf sur macOS)
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
