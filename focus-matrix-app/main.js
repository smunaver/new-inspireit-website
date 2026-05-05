const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const sudo = require('sudo-prompt');
const { exec } = require('child_process');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    frame: false,
    transparent: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

const HOSTS_PATH = 'C:\\Windows\\System32\\drivers\\etc\\hosts';
const TMP_HOSTS = path.join(app.getPath('userData'), 'hosts_matrix_tmp');

const SITES_TO_BLOCK = [
  'www.facebook.com', 'facebook.com', 'm.facebook.com',
  'www.twitter.com', 'twitter.com', 'x.com',
  'www.instagram.com', 'instagram.com',
  'www.youtube.com', 'youtube.com',
  'www.reddit.com', 'reddit.com'
];

ipcMain.on('toggle-focus', (event, enabled) => {
  try {
    // 1. Read current hosts file content (requires no elevation to read)
    let content = fs.readFileSync(HOSTS_PATH, 'utf8');
    
    // 2. Clean up any existing Focus Matrix blocks (legacy or current)
    const regex = /\n*# --- INSPIREIT FOCUS MATRIX START ---[\s\S]*?# --- INSPIREIT FOCUS MATRIX END ---\n*/g;
    content = content.replace(regex, '').trim();

    if (enabled) {
      // 3. Generate the new block list with REAL newlines
      let blockLines = '\n\n# --- INSPIREIT FOCUS MATRIX START ---\n';
      SITES_TO_BLOCK.forEach(site => {
        blockLines += `127.0.0.1 ${site}\n`;
        blockLines += `::1 ${site}\n`;
      });
      blockLines += '# --- INSPIREIT FOCUS MATRIX END ---\n';
      content += blockLines;
    }

    // 4. Write to a temporary file in user data (no admin needed for this)
    fs.writeFileSync(TMP_HOSTS, content);

    // 5. Use sudo-prompt only for the ATOMIC COPY operation
    // This is the most robust way to ensure encoding and newlines are preserved
    const command = `copy /Y "${TMP_HOSTS}" "${HOSTS_PATH}" && ipconfig /flushdns`;
    
    const options = {
      name: 'Inspireit Focus Matrix'
    };

    sudo.exec(command, options, (error) => {
      if (error) {
        console.error(error);
        event.reply('focus-status', { success: false, error: 'Authorization Denied.' });
      } else {
        event.reply('focus-status', { success: true, enabled });
      }
    });

  } catch (err) {
    console.error(err);
    event.reply('focus-status', { success: false, error: 'Internal Error: ' + err.message });
  }
});

ipcMain.on('close-app', () => app.quit());
ipcMain.on('minimize-app', () => mainWindow.minimize());
