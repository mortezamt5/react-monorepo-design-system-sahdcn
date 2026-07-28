import { getPlatform } from '../../../platform';

const SERVER_NAME_KEY = 'liftcom.server-name';

class ServerService {
  getServerName(): string | null {
    return localStorage.getItem(SERVER_NAME_KEY);
  }

  setServerName(serverName: string): void {
    localStorage.setItem(SERVER_NAME_KEY, serverName.trim());
  }

  clearServerName(): void {
    localStorage.removeItem(SERVER_NAME_KEY);
  }

  getBaseUrl(): string {
    const serverName = this.getServerName();
    const desktopMode = getPlatform().info.type === 'desktop';
    // Desktop
    if (desktopMode) {
      if (!serverName) {
        throw new Error('Server address is required.');
      }

      return this.normalize(serverName);
    }

    // Web
    if (!serverName) {
      return window.location.origin;
    }

    return this.normalize(serverName);
  }

  private normalize(url: string): string {
    const value = url.trim();

    if (value.startsWith('http://') || value.startsWith('https://')) {
      return value;
    }

    return `http://${value}`;
  }
}

export const serverService = new ServerService();
