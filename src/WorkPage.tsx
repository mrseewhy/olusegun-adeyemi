import { Link } from 'react-router'
import { caseStudies } from './caseStudies'
import { ClientCard, ContactBlock, ProjectRow } from './components'
import { clientWork, profile, projectCategories, projects } from './content'
import { Layout, PageHero } from './Layout'

const linkedin = profile.links.find((l) => l.label === 'LinkedIn')?.href

// Projects that have a case study are listed with the case studies, not again below.
const moreProducts = projects.filter((p) => !caseStudies.some((c) => c.client === p.name))

const groups = projectCategories
  .map((cat) => ({ ...cat, items: moreProducts.filter((p) => p.category === cat.id) }))
  .filter((g) => g.items.length > 0)

export default function WorkPage() {
  return (
    <Layout page="work">
      <div className="dark">
        <PageHero back={{ href: '/', label: 'Back to home' }} title="Work">
          <nav className="jump-links" aria-label="On this page">
            <a href="#cases-title">{caseStudies.length} case studies ↓</a>
            <a href="#clients-title">{clientWork.length} client platforms ↓</a>
          </nav>
        </PageHero>
      </div>

      <section className="light directory" aria-labelledby="cases-title">
        <div className="wrap">
          <h2 id="cases-title">Case studies</h2>
          <ul>
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <Link to={study.path}>
                  <strong>{study.client}</strong>
                  <span>{study.headline}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section
          key={g.id}
          className={`light${gi % 2 === 0 ? ' light-alt' : ''}`}
          aria-labelledby={`${g.id}-title`}
        >
          <div className="wrap">
            <header className="head">
              <h2 id={`${g.id}-title`}>{g.title}</h2>
              <p>{g.intro}</p>
            </header>
            <div className="projects">
              {g.items.map((p, i) => (
                <ProjectRow key={p.name} p={p} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section
        className={`light${groups.length % 2 === 0 ? ' light-alt' : ''}`}
        aria-labelledby="clients-title"
      >
        <div className="wrap">
          <header className="head">
            <h2 id="clients-title">Client platforms</h2>
            <p>Websites and web apps I engineered for clients.</p>
          </header>
          <div className="clients">
            {clientWork.map((c) => (
              <ClientCard key={c.name} c={c} />
            ))}
          </div>
        </div>
      </section>

      <ContactBlock linkedin={linkedin} />
    </Layout>
  )
}
