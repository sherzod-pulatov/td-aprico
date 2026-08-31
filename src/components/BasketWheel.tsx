import { useEffect, useRef, useState } from 'react'

type CatalogKey = 'Орехи' | 'Сухофрукты' | 'Цукаты' | 'Фруктово-ореховые смеси'

interface Props {
  onSelect: (catalog: CatalogKey) => void
}

const SPEED_DEG_PER_MS = 360 / 12000 // 12-second full rotation

const SECTIONS: {
  key: CatalogKey
  label: string
  sub: string
  startAngle: number
  fill: string
  textX: number
  textY: number
}[] = [
  { key: 'Орехи', label: 'Орехи', sub: 'Nuts', startAngle: -90, fill: '#2A5C28', textX: 58, textY: -58 },
  { key: 'Сухофрукты', label: 'Сухофрукты', sub: 'Dried Fruits', startAngle: 0, fill: '#C41230', textX: 58, textY: 58 },
  { key: 'Цукаты', label: 'Цукаты', sub: 'Candied Fruits', startAngle: 90, fill: '#D4A820', textX: -58, textY: 58 },
  { key: 'Фруктово-ореховые смеси', label: 'Смеси', sub: 'Fruit & Nut Mixes', startAngle: 180, fill: '#A71C2B', textX: -58, textY: -58 },
]

function sectorPath(startDeg: number, r: number) {
  const a1 = (startDeg * Math.PI) / 180
  const a2 = ((startDeg + 90) * Math.PI) / 180
  const x1 = r * Math.cos(a1), y1 = r * Math.sin(a1)
  const x2 = r * Math.cos(a2), y2 = r * Math.sin(a2)
  return `M 0 0 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`
}

export default function BasketWheel({ onSelect }: Props) {
  const [paused, setPaused] = useState(false)
  const [hoveredKey, setHoveredKey] = useState<CatalogKey | null>(null)

  // Refs for direct DOM manipulation — avoids 60fps re-renders
  const basketRef = useRef<SVGGElement>(null)
  const labelRefs = useRef<(SVGGElement | null)[]>([null, null, null, null])
  const angleRef = useRef(0)
  const lastTimeRef = useRef<number | undefined>(undefined)
  const pausedRef = useRef(false)
  const rafRef = useRef<number | undefined>(undefined)

  // Keep pausedRef in sync so the rAF loop can read it without stale closure
  useEffect(() => { pausedRef.current = paused }, [paused])

  useEffect(() => {
    const step = (now: number) => {
      if (!pausedRef.current) {
        if (lastTimeRef.current !== undefined) {
          angleRef.current = (angleRef.current + (now - lastTimeRef.current) * SPEED_DEG_PER_MS) % 360
        }
        lastTimeRef.current = now

        // Rotate the basket group
        basketRef.current?.setAttribute('transform', `rotate(${angleRef.current})`)

        // Counter-rotate each label: rotate(-angle) translate(tx, ty)
        // Applied inside the rotating basket group this keeps labels screen-upright
        labelRefs.current.forEach((el, i) => {
          if (!el) return
          const { textX, textY } = SECTIONS[i]
          el.setAttribute('transform', `rotate(${-angleRef.current}) translate(${textX}, ${textY})`)
        })
      } else {
        lastTimeRef.current = undefined
      }

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => { if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current) }
  }, [])

  const R = 128
  const SIZE = 360

  return (
    <div
      style={{ position: 'relative', width: SIZE, height: SIZE }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); setHoveredKey(null) }}
    >
      <svg
        viewBox="-130 -130 260 260"
        width={SIZE}
        height={SIZE}
        style={{ display: 'block', overflow: 'visible' }}
      >
        {/* Static outer decorative ring */}
        <circle cx={0} cy={0} r={R + 9} fill="none" stroke="#C4B48A" strokeWidth={2} opacity={0.4} />
        <circle cx={0} cy={0} r={R + 14} fill="none" stroke="#C4B48A" strokeWidth={1} opacity={0.2} />
        <circle cx={0} cy={0} r={R + 14} fill="none" stroke="var(--secondary)" strokeWidth={1} opacity={0.15} strokeDasharray="8 4" />

        {/* Rotating basket group */}
        <g ref={basketRef}>
          {/* Wicker fill ring */}
          <circle cx={0} cy={0} r={R + 6} fill="#C41230" opacity={0.12} />

          {/* Sectors */}
          {SECTIONS.map((s, i) => (
            <path
              key={s.key}
              d={sectorPath(s.startAngle, R)}
              fill={s.fill}
              stroke="#FFFDF5"
              strokeWidth={2}
              opacity={hoveredKey === s.key ? 1 : 0.82}
              style={{ cursor: 'pointer', transition: 'opacity 0.15s' }}
              onMouseEnter={() => setHoveredKey(s.key)}
              onMouseLeave={() => setHoveredKey(null)}
              onClick={() => onSelect(s.key)}
            />
          ))}

          {/* Cross dividers */}
          <line x1={0} y1={-R} x2={0} y2={R} stroke="#FFFDF5" strokeWidth={2} opacity={0.5} style={{ pointerEvents: 'none' }} />
          <line x1={-R} y1={0} x2={R} y2={0} stroke="#FFFDF5" strokeWidth={2} opacity={0.5} style={{ pointerEvents: 'none' }} />

          {/* Center hub */}
          <circle cx={0} cy={0} r={26} fill="#C8A048" opacity={0.95} style={{ pointerEvents: 'none' }} />
          <circle cx={0} cy={0} r={22} fill="none" stroke="#FFFDF5" strokeWidth={1.5} opacity={0.5} style={{ pointerEvents: 'none' }} />
          <circle cx={0} cy={0} r={14} fill="#D4A820" opacity={0.9} style={{ pointerEvents: 'none' }} />

          {/* Counter-rotating labels — inside basket group but cancelling its rotation */}
          {SECTIONS.map((s, i) => (
            <g
              key={`lbl-${s.key}`}
              ref={(el) => { labelRefs.current[i] = el }}
              transform={`translate(${s.textX}, ${s.textY})`}
              style={{ pointerEvents: 'none' }}
            >
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={hoveredKey === s.key ? 13 : 11}
                fontFamily="Fraunces, serif"
                fontStyle="italic"
                fill="#FFFFFF"
                style={{ userSelect: 'none', transition: 'font-size 0.15s' }}
              >
                {s.label}
              </text>
            </g>
          ))}
        </g>

        {/* Static hint ring when spinning */}
        {!paused && (
          <circle cx={0} cy={0} r={R + 6} fill="transparent" style={{ cursor: 'default' }} />
        )}
      </svg>

      {/* Hover tooltip */}
      {hoveredKey && (
        <div
          style={{
            position: 'absolute',
            bottom: -44,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--secondary)',
            color: '#FFFFFF',
            padding: '5px 14px',
            fontSize: '10px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {SECTIONS.find((s) => s.key === hoveredKey)?.sub}
        </div>
      )}

      {/* "Hover to browse" ring label — visible only when spinning */}
      {!paused && (
        <div
          style={{
            position: 'absolute',
            bottom: -28,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '9px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--muted-foreground)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: 0.55,
          }}
        >
          Наведите
        </div>
      )}
    </div>
  )
}
