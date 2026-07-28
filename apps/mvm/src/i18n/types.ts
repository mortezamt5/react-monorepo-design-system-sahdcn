import commonEn from '../shared/i18n/en.json';

import authEn from '../features/auth/i18n/en.json';

export type AppResources = {
  common: typeof commonEn;
  auth: typeof authEn;
};

export type AppLanguage = 'en' | 'sv';

export type AppNamespace = keyof AppResources;
