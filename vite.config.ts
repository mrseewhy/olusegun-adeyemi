import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

// Cloudflare Pages serves 404.html, with a 404 status, for any address it has no file for.
// Each real page gets its own copy of the app's HTML (work.html is served at /work), so it
// returns 200. Case-study paths are read from caseStudies.ts, so new ones are picked up.
function cloudflareRoutes(): Plugin {
  return {
    name: 'cloudflare-routes',
    apply: 'build',
    closeBundle() {
      const dist = resolve(__dirname, 'dist')
      const studies = readFileSync(resolve(__dirname, 'src/caseStudies.ts'), 'utf8')
      const paths = ['/work', ...[...studies.matchAll(/path: '(\/case-studies\/[a-z0-9-]+)'/g)].map((m) => m[1])]
      for (const p of paths) {
        const file = resolve(dist, `.${p}.html`)
        mkdirSync(dirname(file), { recursive: true })
        copyFileSync(resolve(dist, 'index.html'), file)
      }
      writeFileSync(resolve(dist, '_redirects'), '/case-studies /work 301\n')
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflareRoutes()],
})
