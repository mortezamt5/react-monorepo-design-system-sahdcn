import type { Platform } from './types';

declare global {
  interface Window {
    electronAPI: {
      sendNotification: (title: string, body: string) => Promise<void>;
      openExternal: (url: string) => Promise<void>;
      getVersion: () => Promise<string>;
    };
  }
}

const platform: Platform = {
  info: {
    type: 'desktop',
    label: 'SIPazon DESKTOP',
    version: '0.1.0', // overwritten async in App.tsx via getVersion()
  },
  sendNotification(title, body) {
    window.electronAPI.sendNotification(title, body);
  },
  openExternal(url) {
    window.electronAPI.openExternal(url);
  },
};

export default platform;