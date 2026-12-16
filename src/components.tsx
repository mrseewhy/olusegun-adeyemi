import { Link } from 'react-router'
import { AdireCloth } from './Adire'
import { caseStudies, type CaseStudyData } from './caseStudies'
import { profile, type ClientWork, type Project } from './content'
import { useInView } from './hooks'

export function BrowserFrame({
  src,
  alt,
  url,
  scrolls,
}: {
  src: string
  alt: string
  url?: string
  scrolls?: boolean
}) {
  return (
    <div className={`frame${scrolls ? ' frame-scrolls' : ''}`}>
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-dots">
          <i />
          <i />
          <i />
        </span>
        {url && <span className="frame-url">{url.replace(/^https:\/\//, '').replace(/\/$/, '')}</span>}
      </div>
      <div className="frame-view">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  )
}

export function ProjectRow({ p, flip }: { p: Project; flip: boolean }) {
  const [ref, seen] = useInView<HTMLElement>(0.45)
  const study = caseStudies.find((c) => c.client === p.name)
  return (
    <article ref={ref} className={`project${flip ? ' project-flip' : ''}${seen ? ' seen' : ''}`}>
      <div className="project-media">
        <BrowserFrame src={p.image} alt={`${p.name} home page`} url={p.live} scrolls={p.scrolls} />
        {(p.note || p.scrolls) && (
          <p className={p.note ? 'frame-note' : 'frame-hint'}>
            {p.note ?? 'Hover to scroll through the site'}
          </p>
        )}
      </div>
      <div className="project-text">
        <p className="project-kind">{p.kind}</p>
        <h3 className="project-name">{p.name}</h3>
        <p className="project-summary">{p.summary}</p>
        <p className="project-detail">{p.detail}</p>
        <p className="project-stack">{p.stack.join(', ')}</p>
        <div className="actions">
          {p.live && (
            <a className="btn btn-indigo" href={p.live} target="_blank" rel="noreferrer">
              {p.liveLabel ?? 'Open live demo'}
            </a>
          )}
          {p.repo && (
            <a className="btn btn-line" href={p.repo} target="_blank" rel="noreferrer">
              View source
            </a>
          )}
        </div>
        {study && (
          <Link className="tl-link project-case" to={study.path}>
            Read the case study
          </Link>
        )}
      </div>
    </article>
  )
}

export function ClientCard({ c }: { c: ClientWork }) {
  const [ref, seen] = useInView<HTMLElement>(0.35)
  return (
    <article ref={ref} className={`client${seen ? ' seen' : ''}`}>
      <BrowserFrame src={c.image} alt={`${c.name} home page`} url={c.live} scrolls />
      <p className="project-kind">{c.kind}</p>
      <h3 className="client-name">
        <a href={c.live} target="_blank" rel="noreferrer">
          {c.name}
        </a>
      </h3>
      <p className="client-summary">{c.summary}</p>
      <p className="client-stack">{c.stack}</p>
      {c.extra && (
        <p className="client-stack">
          <a href={c.extra.href} target="_blank" rel="noreferrer">{c.extra.label}</a>
        </p>
      )}
    </article>
  )
}

export function CaseRow({ c, index }: { c: CaseStudyData; index: number }) {
  const [ref, seen] = useInView<HTMLLIElement>(0.35)
  return (
    <li ref={ref} className={seen ? 'seen' : undefined}>
      <Link className={`case${index % 2 === 1 ? ' case-flip' : ''}`} to={c.path}>
        <div className="case-media">
          <BrowserFrame src={c.shot.src} alt={`${c.client} website`} url={c.shot.url} scrolls={c.shot.scrolls} />
          {c.shot.caption && <p className="case-shot-note">{c.shot.caption}</p>}
        </div>
        <div className="case-main">
          <p className="case-client">
            {c.period ? `${c.client}, ${c.period}` : c.client}
          </p>
          <h3 className="case-title">{c.title}</h3>
          {c.credentials && (
            <ul className="creds">
              {c.credentials.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <p className="case-outcome">{c.outcome}</p>
          <span className="case-cta">Read the case study</span>
        </div>
      </Link>
    </li>
  )
}

/** Section heading with an optional "see all" link on the right. */
export function SectionHead({
  id,
  title,
  intro,
  more,
}: {
  id: string
  title: string
  intro?: string
  more?: { href: string; label: string }
}) {
  return (
    <header className="head head-split">
      <div>
        <h2 id={id}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {more && (
        <Link className="see-all" to={more.href}>
          {more.label}
        </Link>
      )}
    </header>
  )
}

export function ContactBlock({ linkedin, title, text }: { linkedin?: string; title?: string; text?: string }) {
  return (
    <section className="dark contact" id="contact" aria-labelledby="contact-title">
      <div className="band">
        <AdireCloth cols={32} rows={1} className="band-cloth" shimmer />
      </div>
      <div className="wrap contact-inner">
        <h2 id="contact-title">{title ?? 'Hiring for a full-stack or applied AI role?'}</h2>
        <p>{text ?? "I'm available for remote roles. LinkedIn is the fastest way to reach me."}</p>
        <div className="actions">
          <a className="btn btn-gold" href={linkedin} target="_blank" rel="noreferrer">
            Message me on LinkedIn
          </a>
          <a className="btn btn-line-light" href={profile.cvUrl} download>
            Download CV
          </a>
          {profile.email && (
            <a className="btn btn-line-light" href={`mailto:${profile.email}`}>
              Email me
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
