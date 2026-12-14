import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://cauarocha.dev',
  output: 'static',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {
        '/_caua-ai': {
          target: 'https://api.cauarocha.dev',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/_caua-ai/, ''),
        },
      },
    },
  },
});
