import { Link } from 'react-router'
import { useEffect } from 'react'
import { caseStudies } from './caseStudies'
import { profile } from './content'
import { Layout, PageHero } from './Layout'

/** Shown for any address the site doesn't have, so a wrong link says so instead of quietly showing the homepage. */
export default function NotFound({ path }: { path: string }) {
  useEffect(() => {
    document.title = `Page not found · ${profile.name}`
  }, [])

  return (
    <Layout page="notfound">
      <div className="dark">
        <PageHero
          back={{ href: '/', label: 'Back to home' }}
          title="Page not found"
          description={`There’s no page at ${path}. The link may be mistyped, or the page may have moved.`}
        >
          <div className="notfound-actions">
            <Link className="btn btn-gold" to="/work">
              See all work
            </Link>
            <Link className="btn btn-line-light" to="/">
              Go to the homepage
            </Link>
          </div>
        </PageHero>
      </div>

      <section className="light" aria-labelledby="notfound-cases">
        <div className="wrap">
          <header className="head">
            <h2 id="notfound-cases">Case studies</h2>
            <p>If you were looking for one of these, here are the current links.</p>
          </header>
          <ul className="notfound-list">
            {caseStudies.map((c) => (
              <li key={c.slug}>
                <Link to={c.path}>
                  <strong>{c.client}</strong>
                  <span>{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  )
}
