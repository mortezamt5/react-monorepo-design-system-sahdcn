import '@repo/theme/style.css';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { ThemeProvider } from '@repo/theme';
import './i18n';
createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
