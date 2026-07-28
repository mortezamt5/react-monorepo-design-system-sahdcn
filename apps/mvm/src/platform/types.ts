export type PlatformType = 'web' | 'desktop';

export interface PlatformInfo {
  type: PlatformType;
  label: string;
  version: string;
}

export interface Platform {
  info: PlatformInfo;
  sendNotification: (title: string, body: string) => void;
  openExternal: (url: string) => void;
}
