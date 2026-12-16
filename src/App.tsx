import { AdireCloth } from './Adire'
import portrait from './assets/olusegun.jpg'
import { caseStudies } from './caseStudies'
import { CaseRow, ContactBlock, SectionHead } from './components'
import { earlier, featured, production, profile, stack, workIntro } from './content'
import { useScrollProgress } from './hooks'
import { Layout } from './Layout'

const bySlug = (slug?: string) => caseStudies.find((c) => c.slug === slug)

/** The featured case studies, in the order content.ts lists them. */
const featuredStudies = featured.map((slug) => {
  const study = bySlug(slug)
  if (!study) throw new Error(`featured: no case study with slug "${slug}"`)
  return study
})

const linkedin = profile.links.find((l) => l.label === 'LinkedIn')?.href

export default function App() {
  const timelineRef = useScrollProgress<HTMLOListElement>()
  return (
    <Layout page="home">
      <div className="dark" id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="hero-who">{profile.kicker}</p>
            <h1 className="hero-title">{profile.headline}</h1>
            <p className="hero-sub">{profile.intro}</p>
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
            intro={workIntro}
            more={{ href: '/work', label: 'See all work' }}
          />
          <ul className="cases">
            {featuredStudies.map((c, i) => (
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
              const study = bySlug(s.study)
              return (
                <li key={s.client} className="tl-item">
                  <p className="tl-period">{s.period}</p>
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
