import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { metadata, missingPage, pages } from './src/pages.ts'

const escapeHtml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Crawlers receive the same metadata as visitors navigating inside React.
function withMeta(html: string, page: typeof missingPage) {
  const tags = Object.entries(metadata(page)).map(([key, value]) => {
    const attribute = key.startsWith('og:') ? 'property' : 'name'
    return `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`
  })
  return html.replace(/<title>.*?<\/title>/, () =>
    [`<title>${escapeHtml(page.title)}</title>`, ...tags].join('\n    '),
  )
}

// Cloudflare Pages serves the extensionless routes and uses 404.html for unknown URLs.
function cloudflareRoutes(): Plugin {
  return {
    name: 'cloudflare-routes',
    apply: 'build',
    writeBundle(options) {
      const dist = resolve(options.dir ?? 'dist')
      const html = readFileSync(resolve(dist, 'index.html'), 'utf8')
      for (const page of [...pages, missingPage]) {
        const file = resolve(dist, page.path === '/' ? 'index.html' : `.${page.path}.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, withMeta(html, page))
      }
      writeFileSync(resolve(dist, '_redirects'), '/case-studies /work 301\n')
    },
  }
}

export default defineConfig({
  plugins: [react(), cloudflareRoutes()],
})
