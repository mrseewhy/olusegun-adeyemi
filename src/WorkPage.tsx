import { useEffect } from 'react'
import { caseStudies, featuredStudies } from './caseStudies'
import { CaseRow, ClientCard, ContactBlock, ProjectRow } from './components'
import { clientWork, profile, projectCategories, projects } from './content'
import { Layout, PageHero } from './Layout'

const linkedin = profile.links.find((l) => l.label === 'LinkedIn')?.href

// Projects that have a case study are listed with the case studies, not again below.
const moreProducts = projects.filter((p) => !caseStudies.some((c) => c.client === p.name))

const groups = projectCategories
  .map((cat) => ({ ...cat, items: moreProducts.filter((p) => p.category === cat.id) }))
  .filter((g) => g.items.length > 0)

export default function WorkPage() {
  useEffect(() => {
    document.title = `Work · ${profile.name}`
  }, [])

  return (
    <Layout page="work">
      <div className="dark">
        <PageHero
          back={{ href: '/', label: 'Back to home' }}
          title="Work"
          description="Production systems for real clients, products I built myself, and the decisions behind them."
        />
      </div>

      <section className="light" aria-labelledby="cases-title">
        <div className="wrap">
          <header className="head">
            <h2 id="cases-title">Case studies</h2>
            <p>Written up in full: the problem, what I built, and the decisions behind it.</p>
          </header>
          <ul className="cases">
            {featuredStudies.map((c, i) => (
              <CaseRow key={c.slug} c={c} index={i} />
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
