/// <reference types="vitest" />
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(),],
    resolve: {
        alias: {
            '@': '/src',
            '@components': '/src/components',
            '@features': '/src/features',
            '@hooks': '/src/hooks',
            '@services': '/src/services',
            '@store': '/src/store',
            '@utils': '/src/utils',
            '@types': '/src/types',
            '@assets': '/src/assets',
            '@i18n': '/src/i18n',
        },
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        css: true,
    },
});
