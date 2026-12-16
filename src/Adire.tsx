import { useEffect, useRef } from 'react'

// Adire eleko-inspired cloth: a patchwork of squares, each with its own
// resist motif, drawn as SVG so it stays crisp and weighs almost nothing.

const S = 100 // patch size in SVG units

type Motif = (key: string) => React.ReactNode

const motifs: Motif[] = [
  // Olokun rings
  (k) => (
    <g key={k}>
      <circle cx="50" cy="50" r="13" />
      <circle cx="50" cy="50" r="26" />
      <circle cx="50" cy="50" r="38" />
    </g>
  ),
  // dot field
  (k) => (
    <g key={k} className="fill">
      {[20, 40, 60, 80].flatMap((x) =>
        [20, 40, 60, 80].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />),
      )}
    </g>
  ),
  // river waves
  (k) => (
    <g key={k}>
      {[22, 40, 58, 76].map((y) => (
        <path key={y} d={`M10 ${y} q10 -9 20 0 t20 0 t20 0 t20 0`} />
      ))}
    </g>
  ),
  // nested squares
  (k) => (
    <g key={k}>
      <rect x="14" y="14" width="72" height="72" />
      <rect x="28" y="28" width="44" height="44" />
      <rect x="42" y="42" width="16" height="16" className="fill" />
    </g>
  ),
  // crossed field with centre eye
  (k) => (
    <g key={k}>
      <path d="M14 14 L86 86 M86 14 L14 86" />
      <circle cx="50" cy="50" r="10" className="fill" />
    </g>
  ),
  // chevrons
  (k) => (
    <g key={k}>
      {[24, 46, 68].map((y) => (
        <path key={y} d={`M14 ${y} L50 ${y + 16} L86 ${y}`} />
      ))}
    </g>
  ),
  // sun
  (k) => (
    <g key={k}>
      <circle cx="50" cy="50" r="15" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <line
            key={i}
            x1={50 + Math.cos(a) * 24}
            y1={50 + Math.sin(a) * 24}
            x2={50 + Math.cos(a) * 38}
            y2={50 + Math.sin(a) * 38}
          />
        )
      })}
    </g>
  ),
  // ladder
  (k) => (
    <g key={k}>
      <path d="M30 10 V90 M70 10 V90" />
      {[22, 38, 54, 70, 86].map((y) => (
        <path key={y} d={`M30 ${y - 4} L70 ${y - 4}`} />
      ))}
    </g>
  ),
]

// Small fixed offsets so the cloth looks hand-dyed rather than machine-printed.
const wobble = [-3, 2, -1, 4, -2, 1, 3, -4]

type Props = {
  cols: number
  rows: number
  className?: string
  /** Let a random square glow now and then, so the cloth feels alive at rest. */
  shimmer?: boolean
  /** Shift which motif each square gets, so small cloths can differ. */
  offset?: number
}

export function AdireCloth({ cols, rows, className, shimmer = false, offset = 0 }: Props) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!shimmer || !svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const patches = svg.querySelectorAll<SVGGElement>('.patch-wrap')
    const timers: number[] = []
    const id = window.setInterval(() => {
      const el = patches[Math.floor(Math.random() * patches.length)]
      el.classList.add('lit')
      timers.push(window.setTimeout(() => el.classList.remove('lit'), 900))
    }, 1400)
    return () => {
      window.clearInterval(id)
      timers.forEach(window.clearTimeout)
    }
  }, [shimmer])

  const patches = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c
      const motif = motifs[(r * 3 + c * 5 + offset) % motifs.length]
      const rot = wobble[(r * 5 + c) % wobble.length]
      patches.push(
        <g
          key={i}
          className="patch-wrap"
          style={{ animationDelay: `${0.05 * (r + c)}s` }}
          transform={`translate(${c * S} ${r * S})`}
        >
          <rect className="hit" width={S} height={S} />
          <g className="patch">
            <g transform={`rotate(${rot} 50 50)`}>{motif(`m${i}`)}</g>
          </g>
        </g>,
      )
    }
  }
  return (
    <svg
      ref={ref}
      className={`adire ${className ?? ''}`}
      viewBox={`0 0 ${cols * S} ${rows * S}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ aspectRatio: `${cols} / ${rows}` }}
      aria-hidden="true"
      focusable="false"
    >
      {/* fold lines between patches */}
      <g className="folds">
        {Array.from({ length: cols - 1 }, (_, c) => (
          <line key={`c${c}`} x1={(c + 1) * S} y1="0" x2={(c + 1) * S} y2={rows * S} />
        ))}
        {Array.from({ length: rows - 1 }, (_, r) => (
          <line key={`r${r}`} x1="0" y1={(r + 1) * S} x2={cols * S} y2={(r + 1) * S} />
        ))}
      </g>
      {patches}
    </svg>
  )
}
