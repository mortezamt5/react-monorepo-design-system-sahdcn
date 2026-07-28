import type { Platform } from './types';

const platform: Platform = {
  info: {
    type: 'web',
    label: 'SIPazon WEB',
    version: '0.1.0',
  },
  sendNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  },
  openExternal(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  },
};

export default platform;
