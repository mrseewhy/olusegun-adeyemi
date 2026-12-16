import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

const NAME = 'Olusegun Adeyemi'

type PageMeta = { path: string; title: string; description: string }

const escapeHtml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Swap the title and description (including the social-preview copies) in a copy of index.html. */
function withMeta(html: string, { title, description }: PageMeta) {
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
}

/** Path, client and one-line outcome of each case study, read from caseStudies.ts. */
function caseStudyPages(): PageMeta[] {
  const src = readFileSync(resolve(import.meta.dirname, 'src/caseStudies.ts'), 'utf8')
  const str = `'((?:[^'\\\\]|\\\\.)*)'`
  const re = new RegExp(`path: ${str},\\s*client: ${str},\\s*title: ${str},\\s*outcome: ${str}`, 'g')
  const unescape = (t: string) => t.replace(/\\(.)/g, '$1')
  return [...src.matchAll(re)].map(([, path, client, title, outcome]) => ({
    path,
    title: `${unescape(client)} case study · ${NAME}`,
    description: `${unescape(title)}. ${unescape(outcome)}`,
  }))
}

// Cloudflare Pages serves 404.html, with a 404 status, for any address it has no file for.
// Each real page gets its own copy of the app's HTML (work.html is served at /work), so it
// returns 200, with its own title and description for search results and shared links.
// Case-study pages are read from caseStudies.ts, so new ones are picked up.
function cloudflareRoutes(): Plugin {
  return {
    name: 'cloudflare-routes',
    apply: 'build',
    closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      const html = readFileSync(resolve(dist, 'index.html'), 'utf8')
      const studies = caseStudyPages()
      if (studies.length === 0) throw new Error('cloudflare-routes: found no case studies in caseStudies.ts')
      const pages: PageMeta[] = [
        {
          path: '/work',
          title: `Work · ${NAME}`,
          description: 'Case studies and client platforms by Olusegun Adeyemi: the problem, what he built, and the decisions behind it.',
        },
        ...studies,
      ]
      for (const page of pages) {
        const file = resolve(dist, `.${page.path}.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, withMeta(html, page))
      }
      writeFileSync(resolve(dist, '_redirects'), '/case-studies /work 301\n')
      writeFileSync(
        resolve(dist, '404.html'),
        withMeta(html, { path: '/404', title: `Page not found · ${NAME}`, description: 'This page does not exist.' }),
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflareRoutes()],
})
