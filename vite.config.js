import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Data do build: o HTML pronto e a primeira renderização no navegador precisam coincidir (hooks/useToday.js).
  define: { __BUILD_DATE__: JSON.stringify(hoje) },
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: { home: 'index.html', 'mundo-azul': 'mundo-azul/index.html' } } },
}));
