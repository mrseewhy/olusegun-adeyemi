import type { CaseStudyData } from './caseStudies'
import { profile } from './content'
import { EvalRun } from './EvalRun'
import { LoadBar } from './LoadBar'
import { BrowserFrame, ContactBlock } from './components'
import { Layout, PageHero } from './Layout'

const linkedin = profile.links.find((l) => l.label === 'LinkedIn')?.href

export default function CaseStudy({ study }: { study: CaseStudyData }) {
  const { proof } = study
  const total = proof.kind === 'evalrun' ? proof.groups.reduce((n, g) => n + g.count, 0) : 0
  const failed = proof.kind === 'evalrun' ? proof.groups.reduce((n, g) => n + (g.failed ?? 0), 0) : 0

  return (
    <Layout page="work">
      <div className="cs">
        <div className="dark">
          <PageHero
            back={{ href: '/work', label: 'Back to work' }}
            label="Case study"
            title={study.client}
            description={study.title}
            aside={
              <section className="evidence" aria-label="Project outcome">
                {proof.kind === 'evalrun' ? (
                  <>
                    <h2>{total - failed} of {total} passed</h2>
                    <p>{study.highlight}<br />{proof.runs.join(' · ')}</p>
                  </>
                ) : (
                  <h2>{study.highlight}</h2>
                )}
                <h3>{study.takeaway.title}</h3>
                <p>{study.takeaway.body}</p>
                {study.credentials && (
                  <ul className="creds creds-hero">
                    {study.credentials.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                <nav className="jump-links" aria-label="On this page">
                  <a href="#cs-fix">How it works ↓</a>
                  <a href="#cs-results">Results ↓</a>
                </nav>
              </section>
            }
          >
            <p className="cs-role">{study.role}{study.period && ` · ${study.period}`}</p>
            {study.links && (
              <div className="actions cs-links">
                {study.links.map((l, i) => (
                  <a
                    key={l.href}
                    className={`btn ${i === 0 ? 'btn-gold' : 'btn-line-light'}`}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </PageHero>
          <div className="wrap cs-proof">
            {study.proof.kind === 'loadbar' ? (
              <LoadBar caption="Time for the server to respond: before my changes, and the live site in December 2026">
                {study.note && <p className="cs-footnote">{study.note}</p>}
              </LoadBar>
            ) : study.proof.kind === 'evalrun' ? (
              <EvalRun
                caption={study.proof.caption}
                groups={study.proof.groups}
                note={study.note}
              />
            ) : (
              <div className="shift">
                <div className="shift-col shift-before">
                  <p className="shift-label">Before</p>
                  <p className="shift-big">{study.proof.before.title}</p>
                  <p className="shift-body">{study.proof.before.body}</p>
                </div>
                <div className="shift-arrow" aria-hidden="true" />
                <div className="shift-col shift-after">
                  <p className="shift-label">After</p>
                  <p className="shift-big">{study.proof.after.title}</p>
                  <p className="shift-body">{study.proof.after.body}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <article className="light cs-body">
          <div className="wrap cs-grid">
            <p className="cs-stack"><strong>Stack</strong> {study.stack.join(', ')}</p>
            <figure className="cs-shot">
              <BrowserFrame
                src={study.shot.src}
                alt={`${study.client} website`}
                url={study.shot.url}
                scrolls={study.shot.scrolls}
              />
              {study.shot.caption ? (
                <figcaption>{study.shot.caption}</figcaption>
              ) : (
                study.shot.scrolls && <figcaption className="hover-hint">Hover to scroll through the site.</figcaption>
              )}
            </figure>

            <p className="cs-summary">{study.summary}</p>

            <section className="cs-section" aria-labelledby="cs-situation">
              <h2 id="cs-situation">The situation</h2>
              {study.situation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section className="cs-section" aria-labelledby="cs-diagnosis">
              <h2 id="cs-diagnosis">{study.findings.title}</h2>
              <p>{study.findings.intro}</p>
              <ul className="cs-findings">
                {study.findings.items.map((d) => (
                  <li key={d.title}>
                    <h3>{d.title}</h3>
                    <p>{d.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cs-section cs-section-wide" aria-labelledby="cs-fix">
              <h2 id="cs-fix">{study.fix.title}</h2>
              <p>{study.fix.intro}</p>
              <figure className="flow" aria-label={study.fix.caption}>
                <div className="flow-visitor">
                  <span>{study.fix.entry}</span>
                </div>
                <ol className="flow-layers">
                  {study.fix.layers.map((l, i) =>
                    l.branches ? (
                      <li key={l.name} className="flow-branches" style={{ animationDelay: `${i * 0.12}s` }}>
                        <p className="flow-branches-label">{l.role}</p>
                        <ul>
                          {l.branches.map((b) => (
                            <li key={b.name} className="flow-branch">
                              <h3>{b.name}</h3>
                              <p>{b.role}</p>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ) : (
                      <li key={l.name} className="flow-layer" style={{ animationDelay: `${i * 0.12}s` }}>
                        <h3>{l.name}</h3>
                        <p>{l.role}</p>
                        {l.note && <p className="flow-note">{l.note}</p>}
                      </li>
                    ),
                  )}
                </ol>
                <figcaption>{study.fix.caption}</figcaption>
              </figure>
            </section>

            <section className="cs-section" aria-labelledby="cs-tradeoffs">
              <h2 id="cs-tradeoffs">Trade-offs I had to manage</h2>
              <div className="cs-tradeoffs">
                {study.tradeoffs.map((t) => (
                  <div key={t.title}>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cs-section" aria-labelledby="cs-results">
              <h2 id="cs-results">Results</h2>
              <ul className="cs-results">
                {study.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {/* Load-bar and evaluation proofs show the note at the top; the before/after one has no room for it. */}
              {study.proof.kind === 'shift' && study.note && <p className="cs-footnote">{study.note}</p>}
            </section>

            <section className="cs-section" aria-labelledby="cs-lessons">
              <h2 id="cs-lessons">What I'd do differently</h2>
              <ul className="cs-lessons">
                {study.lessons.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        <ContactBlock
          linkedin={linkedin}
          title="Discuss this project"
          text="I'm happy to go deeper on any of this, including what I'd change about the architecture today."
        />
      </div>
    </Layout>
  )
}
