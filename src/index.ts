import {createRequire} from 'node:module';
import path from 'node:path';
import {app, BrowserWindow} from 'electron';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
const require = createRequire(import.meta.url);
const squirrelStartup: unknown = require('electron-squirrel-startup');
if (squirrelStartup === true) {
	app.quit();
}

const createWindow = (): void => {
	const mainWindow = new BrowserWindow({
		height: 600,
		width: 800,
		webPreferences: {
			nodeIntegration: true,
			sandbox: false,
			preload: path.resolve(import.meta.dirname, 'preload.mjs'),
		},
	});

	void mainWindow.loadFile(path.resolve(import.meta.dirname, '../src/index.html'));
	mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') {
		app.quit();
	}
});

app.on('activate', () => {
	if (BrowserWindow.getAllWindows().length === 0) {
		createWindow();
	}
});
