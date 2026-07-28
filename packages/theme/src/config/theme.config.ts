export const themeConfig = {
  storageKey: 'liftcom-theme',
  accentStorageKey: 'liftcom-theme-accent',

  defaultTheme: 'system',
  defaultAccent: 'blue',

  enableSystem: true,

  themes: [
    {
      value: 'light',
      label: 'Light',
    },
    {
      value: 'dark',
      label: 'Dark',
    },
    {
      value: 'system',
      label: 'System',
    },
  ],

  accents: [
    { value: 'blue', color: '#3b82f6' },
    { value: 'green', color: '#22c55e' },
    { value: 'purple', color: '#a855f7' },
    { value: 'orange', color: '#f97316' },
    { value: 'red', color: '#ef4444' },
  ],
} as const;
