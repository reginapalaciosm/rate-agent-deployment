import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import site from './src/content/site.json'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// base './' makes the build work on GitHub Pages under any repository name.
export default defineConfig({
  base: './',
  // Recharts alone is ~570 kB minified (~170 kB gzipped); acceptable for this single page.
  build: { chunkSizeWarningLimit: 700 },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inject-site-meta',
      transformIndexHtml: (html) =>
        html
          .replace('%SITE_TITLE%', escapeHtml(site.meta.title))
          .replace('%SITE_DESCRIPTION%', escapeHtml(site.meta.description)),
    },
  ],
})
