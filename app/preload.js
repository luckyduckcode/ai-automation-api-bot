const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    sendMessage: (message) => ipcRenderer.send('message', message),
    onResponse: (callback) => ipcRenderer.on('ai-response', (_event, value) => callback(value)),
    onHardwareResult: (callback) => ipcRenderer.on('hardware-result', (_event, value) => callback(value)),
    onModelsList: (callback) => ipcRenderer.on('models-list', (_event, value) => callback(value)),
    onPullProgress: (callback) => ipcRenderer.on('pull-progress', (_event, value) => callback(value)),
    onFolderSelected: (callback) => ipcRenderer.on('folder-selected', (_event, value) => callback(value)),
    onFileSaved: (callback) => ipcRenderer.on('file-saved', (_event, value) => callback(value)),
    onFileSaveError: (callback) => ipcRenderer.on('file-save-error', (_event, value) => callback(value)),
    onAPIServerStarted: (callback) => ipcRenderer.on('api-server-started', (_event, value) => callback(value)),
    onAPIInfo: (callback) => ipcRenderer.on('api-info', (_event, value) => callback(value)),
    onAPIKeyGenerated: (callback) => ipcRenderer.on('api-key-generated', (_event, value) => callback(value)),
    getAPIInfo: () => ipcRenderer.send('get-api-info'),
    generateAPIKey: (name) => ipcRenderer.send('generate-api-key', name)
});
