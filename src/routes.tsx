import { useLayoutEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router'
import CaseStudy from './CaseStudy'
import { caseStudies } from './caseStudies'
import { metadata, missingPage, pages } from './pages'
import NotFound from './NotFound'

/** Wraps every page: puts a new page at the top, and restores the position on Back. */
export function Root() {
  const { key, hash, pathname } = useLocation()
  const type = useNavigationType()
  useLayoutEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const page = pages.find((p) => p.path === path) ?? missingPage
    document.title = page.title
    for (const [key, value] of Object.entries(metadata(page))) {
      const attribute = key.startsWith('og:') ? 'property' : 'name'
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, key)
        document.head.append(tag)
      }
      tag.content = value
    }
  }, [pathname])

  // ScrollRestoration handles Back and Forward. A link to a new page starts at the top,
  // instantly: the site's smooth scrolling would otherwise leave it where the last page was.
  // A link to a section (/#experience) is scrolled by Layout once that section exists.
  useLayoutEffect(() => {
    if (type !== 'POP' && !hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [key, hash, type])

  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  )
}

export function StudyPage() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/$/, '')
  const study = caseStudies.find((c) => c.path === path)
  // The key remounts the page when moving from one case study to another.
  return study ? <CaseStudy key={study.slug} study={study} /> : <NotFound path={pathname} />
}

export function Missing() {
  const { pathname } = useLocation()
  return <NotFound path={pathname} />
}
