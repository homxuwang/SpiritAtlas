import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Rewrites Vite's default ESM <script type="module" crossorigin> into a
 * Xiaohongshu Mini-Tool compliant classic script (<script defer src="./assets/app.js">).
 */
function xhsMiniToolHtmlPlugin(): Plugin {
  return {
    name: 'xhs-minitool-classic-html',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<script\s+type="module"\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/\s+crossorigin(?=[>\s])/g, '');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), xhsMiniToolHtmlPlugin()],
  build: {
    target: ['es2017', 'chrome61'],
    cssTarget: 'chrome61',
    cssCodeSplit: false,
    sourcemap: false,
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'SpiritAtlasApp',
        entryFileNames: 'assets/app.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
