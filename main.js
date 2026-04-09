if (require('electron-squirrel-startup')) app.quit();
const { app, BrowserWindow, screen, ipcMain, Tray, Menu } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;

  const appWidth = 600; // Defina aqui a largura que você deseja
  const appHeight = 40;

  const win = new BrowserWindow({
    width: appWidth,      // Largura total da tela
    height: appHeight,        // Altura fina de topbar
    x: Math.floor((screenWidth - appWidth) / 2),
    y: 0,
    frame: false,      // Remove bordas e botões de fechar/minimizar
    alwaysOnTop: true, // Mantém acima de todas as janelas
    transparent: true, // Permite design com cantos arredondados ou transparência
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
  
  // Opcional: Remove da barra de tarefas (Alt+Tab ainda funciona dependendo do OS)
  // win.setSkipTaskbar(true); 
}

app.whenReady().then(() => {
    createWindow();
    const iconPath = path.join(__dirname, 'icon.png');
    // 2. Criar o Tray
  tray = new Tray(iconPath);

    // 3. Criar um Menu de contexto (botão direito no ícone)
    const contextMenu = Menu.buildFromTemplate([
        { label: 'One World Radio', enabled: true }, // Um título desativado
        { type: 'separator' },
        { 
            label: 'Exibir/Esconder', 
            click: () => {
                const win = BrowserWindow.getAllWindows()[0];
                win.isVisible() ? win.hide() : win.show();
            } 
        },
        { 
            label: 'Sair', 
            click: () => {
                app.quit();
            } 
        }
    ]);
    // 4. Aplicar o menu e um Tooltip (texto ao passar o mouse)
    tray.setToolTip('Tomorrowland - One World Rádio');
    tray.setContextMenu(contextMenu);

    // Opcional: Mostrar/Esconder a barra ao clicar com o botão esquerdo no ícone
    tray.on('click', () => {
        const win = BrowserWindow.getAllWindows()[0];
        win.isVisible() ? win.hide() : win.show();
    });
});

ipcMain.on('close-app', () => {
  app.quit();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});