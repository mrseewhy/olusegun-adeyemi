import { Link } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { profile } from './content'
import { useActiveSection } from './hooks'

export type PageKey = 'home' | 'work' | 'notfound'

type NavItem = { label: string; page?: string; section: string }

// Work is a page of its own; the rest are homepage sections.
const items: NavItem[] = [
  { label: 'Work', page: '/work', section: 'work' },
  { label: 'Experience', section: 'experience' },
  { label: 'Stack', section: 'stack' },
  { label: 'Contact', section: 'contact' },
]

const homeSections = items.map((i) => i.section)
const noSections: string[] = []
const year = new Date().getFullYear()

function hrefFor(item: NavItem, page: PageKey) {
  if (item.page) return item.page
  return page === 'home' ? `#${item.section}` : `/#${item.section}`
}

function SiteNav({ page }: { page: PageKey }) {
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const activeSection = useActiveSection(page === 'home' ? homeSections : noSections)

  const isActive = (item: NavItem) =>
    page === 'home' ? activeSection === item.section : item.page !== undefined && page === item.section

  // The toggle comes after the menu in the page, so opening the menu moves focus to its first
  // link. Escape closes it and returns focus to the toggle. Tabbing out of the header closes it,
  // as does the screen growing past the breakpoint.
  useEffect(() => {
    if (!open) return
    headerRef.current?.querySelector<HTMLAnchorElement>('#nav-menu a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const mq = window.matchMedia('(min-width: 901px)')
    const onResize = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className={`nav${open ? ' nav-open' : ''}`}
      onBlur={(e) => {
        // Only when focus lands on something else. A tap on the toggle can blur with no target
        // (Safari doesn't focus buttons), and closing then would let the click reopen the menu.
        const next = e.relatedTarget as Node | null
        if (open && next && !e.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <Link className="nav-mark" to="/" onClick={() => setOpen(false)}>
        {profile.name}
      </Link>

      <nav aria-label="Main" className="nav-main">
        <ul className="nav-links" id="nav-menu">
          {items.map((item) => {
            const href = hrefFor(item, page)
            const props = {
              'aria-current': isActive(item) ? (item.page ? ('page' as const) : ('true' as const)) : undefined,
              onClick: () => setOpen(false),
            }
            return (
              <li key={item.label}>
                {/* A section on this page is a plain anchor, so the browser scrolls to it. */}
                {href.startsWith('#') ? (
                  <a href={href} {...props}>
                    {item.label}
                  </a>
                ) : (
                  <Link to={href} {...props}>
                    {item.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="nav-actions">
        <a className="btn btn-gold btn-sm" href={profile.cvUrl} download aria-label="Download CV">
          <span className="cv-full">Download CV</span>
          <span className="cv-short">CV ↓</span>
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

/** Top of every page except the homepage: a way back, a short title and a line of context. */
export function PageHero({
  back,
  title,
  description,
  label,
  children,
  aside,
}: {
  back: { href: string; label: string }
  title: string
  description?: string
  label?: string
  aside?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header className="page-hero wrap">
      <div>
        <Link className="page-back" to={back.href}>
          {back.label}
        </Link>
        {label && <p className="page-label">{label}</p>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-desc">{description}</p>}
        {children}
      </div>
      {aside}
    </header>
  )
}

export function Layout({ page, children }: { page: PageKey; children: React.ReactNode }) {
  // Arriving from another page at /#section: the browser looks for the target
  // before React has rendered it, so jump once the page exists.
  // Images above the target load afterwards and push it down, so keep it
  // pinned while the layout settles, and let go as soon as the visitor scrolls.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id ? document.getElementById(id) : null
    if (!target) return
    const pin = () => target.scrollIntoView({ behavior: 'instant' })
    const observer = new ResizeObserver(pin)
    const release = () => {
      observer.disconnect()
      window.clearTimeout(timer)
      for (const e of ['wheel', 'touchstart', 'keydown']) window.removeEventListener(e, release)
    }
    pin()
    observer.observe(document.body)
    const timer = window.setTimeout(release, 2500)
    for (const e of ['wheel', 'touchstart', 'keydown']) window.addEventListener(e, release, { passive: true })
    return release
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav page={page} />
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>
            © {year} {profile.name}
          </p>
          <ul>
            {profile.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}
