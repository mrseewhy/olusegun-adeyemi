import type { CSSProperties } from 'react'
import { useInView } from './hooks'

/**
 * A test run drawn as one square per case, grouped by category. The squares
 * fill in order when the strip scrolls into view, like a test runner ticking.
 */
export function EvalRun({
  caption,
  groups,
  note,
}: {
  caption: string
  /** `failed` cases are drawn last in their group, as open squares. */
  groups: { label: string; count: number; failed?: number }[]
  note?: string
}) {
  const [ref, seen] = useInView<HTMLElement>(0.4)
  // Where each group's squares start in the overall fill order.
  const starts = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.count, 0))

  return (
    <figure ref={ref} className={`evalrun${seen ? ' run' : ''}`}>
      <figcaption className="evalrun-head">{caption}</figcaption>

      <ol className="evalrun-groups">
        {groups.map((g, gi) => (
          <li key={g.label} className="evalrun-group">
            <span className="evalrun-cells" aria-hidden="true">
              {Array.from({ length: g.count }, (_, ci) => (
                <i
                  key={ci}
                  className={ci >= g.count - (g.failed ?? 0) ? 'fail' : undefined}
                  style={{ '--i': starts[gi] + ci } as CSSProperties}
                />
              ))}
            </span>
            <span className="evalrun-label">
              {g.label} <b>{g.failed ? `${g.count - g.failed} of ${g.count}` : g.count}</b>
            </span>
          </li>
        ))}
      </ol>

      {note && <p className="cs-footnote">{note}</p>}
    </figure>
  )
}
