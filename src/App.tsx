import { AdireCloth } from './Adire'
import portrait from './assets/olusegun.jpg'
import { caseStudies } from './caseStudies'
import { CaseRow, ContactBlock, SectionHead } from './components'
import { earlier, production, profile, stack } from './content'
import { useScrollProgress } from './hooks'
import { Layout } from './Layout'

/** How many case studies the homepage previews before "See all work". */
const PREVIEW = 4

/** The case study for a timeline entry, matched on the client name. */
const caseFor = (client: string) => caseStudies.find((c) => client.startsWith(c.client))

const linkedin = profile.links.find((l) => l.label === 'LinkedIn')?.href

export default function App() {
  const timelineRef = useScrollProgress<HTMLOListElement>()
  return (
    <Layout page="home">
      <div className="dark" id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="hero-who">{profile.name}, software engineer in Lagos</p>
            <h1 className="hero-title">{profile.headline}</h1>
            <p className="hero-sub">I work across applied AI and full-stack development. {profile.intro}</p>
            <div className="actions">
              <a className="btn btn-gold" href={profile.cvUrl} download>
                Download CV
              </a>
              <a className="btn btn-line-light" href="/work">
                See my work
              </a>
            </div>
            <p className="hero-avail">Open to remote roles.</p>
          </div>

          <figure className="portrait">
            <AdireCloth cols={4} rows={5} shimmer />
            <img src={portrait} alt={`Portrait of ${profile.name}`} width={800} height={600} />
          </figure>
        </section>
      </div>

      <section className="light light-alt" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead
            id="work-title"
            title="Selected work"
            intro="Real systems for real clients, written up in full: what I found, what I built and what it cost."
            more={{ href: '/work', label: 'See all work' }}
          />
          <ul className="cases">
            {caseStudies.slice(0, PREVIEW).map((c, i) => (
              <CaseRow key={c.slug} c={c} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <section className="light" id="experience" aria-labelledby="exp-title">
        <div className="wrap">
          <header className="head">
            <h2 id="exp-title">Experience</h2>
            <p>Production systems for real users, most recent first.</p>
          </header>
          <ol className="timeline" ref={timelineRef}>
            {production.map((s) => {
              const study = caseFor(s.client)
              return (
                <li key={s.client} className="tl-item">
                  <p className="tl-period">{s.period || 'Bigyard client'}</p>
                  <div className="tl-body">
                    <p className="tl-org">
                      <strong>{s.client}</strong> <span>{s.role}</span>
                    </p>
                    <h3 className="tl-title">{s.title}</h3>
                    <p className="tl-text">{s.body}</p>
                    <p className="tl-outcome">{s.outcome}</p>
                    {study && (
                      <a className="tl-link" href={study.path}>
                        Read the case study
                      </a>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
          <p className="earlier">{earlier}</p>
        </div>
      </section>

      <section className="dark" id="stack" aria-labelledby="stack-title">
        <div className="wrap">
          <header className="head">
            <h2 id="stack-title">What I work with</h2>
          </header>
          <dl className="stack">
            {stack.map((g) => (
              <div key={g.group} className="stack-row">
                <dt>{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactBlock linkedin={linkedin} />
    </Layout>
  )
}
