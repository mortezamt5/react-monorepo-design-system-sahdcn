import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig(({ mode }) => {
  const isDesktop = mode === 'desktop';

  return {
    plugins: [react(), tailwindcss()],
    // Electron needs relative paths; web uses absolute
    base: isDesktop ? './' : '/',
    define: {
      __PLATFORM__: JSON.stringify(isDesktop ? 'desktop' : 'web'),
    },
    resolve: {
      alias: {
        // Resolved at build time → correct platform implementation
        '@/platform': path.resolve(
          __dirname,
          `src/platform/index.${isDesktop ? 'electron' : 'web'}.ts`,
        ),
        '@': path.resolve(__dirname, 'src'),
      },
    },
    server: {
      port: 5173,
      strictPort: true,
    },
    build: {
      outDir: isDesktop ? 'dist-desktop' : 'dist-web',
      emptyOutDir: true,
      sourcemap: true,
    },
  };
});
