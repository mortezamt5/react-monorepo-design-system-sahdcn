import commonEn from '../shared/i18n/common/en.json';
import commonSv from '../shared/i18n/common/sv.json';

import validationEn from '../shared/i18n/validation/en.json';
import validationSv from '../shared/i18n/validation/sv.json';

import authEn from '../features/auth/i18n/en.json';
import authSv from '../features/auth/i18n/sv.json';

export const defaultNS = 'common';

export const resources = {
  en: {
    common: commonEn,
    auth: authEn,
    validation: validationEn,
  },

  sv: {
    common: commonSv,
    auth: authSv,
    validation: validationSv,
  },
} as const;
