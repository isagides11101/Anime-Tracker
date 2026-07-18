const {app, BrowserWindow}= require('electron');

function crearventana (){
  const ventana = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences:{
      nodeIntegration: true,
      contextIsolation: false
    }
  })
  ventana.loadFile('index.html');
}

  app.whenReady().then(crearventana)
  app.on('window-all-closed', () =>{
    if (process.platform !== 'darwin') app.quit();
  })