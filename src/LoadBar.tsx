import { useEffect, useState } from 'react'
import { useInView } from './hooks'

// The Data Science Nigeria load time: plays when scrolled into view.
// The "before" timer counts up to ~60 s while its bar fills, then the
// "after" bar snaps in. Reduced-motion users see the end state.
const BEFORE_MS = 1800
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const DEFAULT_CAPTION =
  'At Data Science Nigeria I cut server response from nearly a minute to under a second, for 100,000+ monthly visitors.'

export function LoadBar({ caption = DEFAULT_CAPTION, children }: { caption?: string; children?: React.ReactNode }) {
  const [ref, seen] = useInView<HTMLElement>(0.5)
  const [counted, setCounted] = useState(0)
  const seconds = reducedMotion ? 60 : counted

  useEffect(() => {
    if (!seen || reducedMotion) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / BEFORE_MS)
      const eased = 1 - Math.pow(1 - t, 3)
      setCounted(Math.round(eased * 60))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen])

  return (
    <figure ref={ref} className={`loadbar${seen ? ' run' : ''}`}>
      <figcaption className="loadbar-caption">{caption}</figcaption>
      <div className="loadbar-row">
        <span className="loadbar-label">Before</span>
        <div className="loadbar-track">
          <div className="loadbar-fill loadbar-before" />
        </div>
        <span className="loadbar-value" aria-label="about 60 seconds">
          {seconds === 60 ? '~60 s' : `${seconds} s`}
        </span>
      </div>
      <div className="loadbar-row">
        <span className="loadbar-label">Dec 2026</span>
        <div className="loadbar-track">
          <div className="loadbar-fill loadbar-after" />
        </div>
        <span className="loadbar-value loadbar-after-value" aria-label="about 0.6 seconds, measured December 2026">0.6 s</span>
      </div>
      {children}
    </figure>
  )
}
