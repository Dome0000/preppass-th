import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
  const base =
    process.env.VITE_BASE_PATH ?? (mode === 'production' ? '/preppass-th/' : '/');

  return {
    base,
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('recharts') || id.includes('d3-')) return 'recharts-vendor';
            if (id.includes('katex')) return 'katex-vendor';
            if (id.includes('marked') || id.includes('dompurify')) return 'markdown-vendor';
            if (id.includes('dexie')) return 'dexie-vendor';
            if (id.includes('@radix-ui')) return 'radix-vendor';
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
            return undefined;
          },
        },
      },
    },
  };
});
