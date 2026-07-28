import { contextBridge, ipcRenderer } from 'electron/renderer';

contextBridge.exposeInMainWorld('mvmElectronAPI', {
  appNotification: (data) => ipcRenderer.send('app-notification-send', data),
  onAppNotification: (callback) => ipcRenderer.on('app-notification-change', (_event, value) => callback(value)),
  appConfig: async () => await ipcRenderer.invoke('app-config'),
  appDbFind: async (dbName, queryOptions) => await ipcRenderer.invoke('app-db-find', dbName, queryOptions),
  appDbInsert: async (dbName, doc) => await ipcRenderer.invoke('app-db-insert', dbName, doc),
  appDbUpdate: async (dbName, query, update, options) => await ipcRenderer.invoke('app-db-update', dbName, query, update, options),
  appDbRemove: async (dbName, query, multi) => await ipcRenderer.invoke('app-db-remove', dbName, query, multi),
  appDbClear: async (dbName) => await ipcRenderer.invoke('app-db-clear', dbName)
});
