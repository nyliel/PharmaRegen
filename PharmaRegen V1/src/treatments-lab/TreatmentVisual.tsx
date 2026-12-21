import { useEffect, useRef, useState } from 'react'
import { imageUrl, type DesignId, type TreatmentId } from './config'
import './animations.css'

function OpticalOverlay({ treatment }: { treatment: TreatmentId }) {
  if (treatment === 'prp') {
    const pts: [number, number, number, number][] = [
      [48, 88, 2.2, 0], [96, 152, 3.1, -1.8], [148, 64, 1.8, -3.4], [198, 178, 2.8, -2.1],
      [252, 92, 3.6, -4.2], [296, 148, 2.1, -0.9], [338, 72, 2.9, -5.1], [122, 206, 2.0, -3.2],
      [226, 48, 2.4, -6.0], [274, 212, 3.2, -2.7], [74, 42, 1.6, -4.8], [312, 198, 1.9, -1.4]
    ]
    return (
      <g fill="none">
        {pts.map(([cx, cy, r, d], i) => (
          <circle
            key={i}
            className="tl-prp-p"
            cx={cx}
            cy={cy}
            r={r}
            fill="rgba(245, 243, 240, 0.78)"
            stroke="rgba(88, 162, 167, 0.55)"
            strokeWidth="0.6"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </g>
    )
  }

  if (treatment === 'pn') {
    return (
      <g fill="none" strokeLinecap="round">
        <path
          className="tl-pn-strand"
          d="M-20 198 C80 120, 160 240, 260 128 C330 50, 390 110, 420 72"
          stroke="rgba(245, 243, 240, 0.52)"
          strokeWidth="1.2"
        />
        <path
          className="tl-pn-strand tl-pn-strand--b"
          d="M-20 132 C76 238, 178 92, 272 184 C340 246, 386 164, 420 196"
          stroke="rgba(199, 217, 216, 0.48)"
          strokeWidth="1.0"
        />
      </g>
    )
  }

  if (treatment === 'exosomes') {
    const orbs: [number, number, number, number][] = [
      [88, 108, 18, 0], [186, 76, 12, -2.5], [278, 138, 22, -4.1],
      [142, 198, 14, -1.6], [312, 64, 10, -5.2], [230, 222, 11, -3.3]
    ]
    return (
      <g fill="none">
        {orbs.map(([cx, cy, r, d], i) => (
          <g key={i} className="tl-exo-orb" style={{ animationDelay: `${d}s` }}>
            <circle cx={cx} cy={cy} r={r} stroke="rgba(245, 243, 240, 0.48)" strokeWidth="0.9" />
            <circle cx={cx} cy={cy} r={r * 0.78} stroke="rgba(199, 217, 216, 0.28)" strokeWidth="0.6" strokeDasharray="3 4" />
            <circle cx={cx - r * 0.24} cy={cy - r * 0.24} r={Math.max(1.4, r * 0.14)} fill="rgba(255,255,255,0.65)" />
          </g>
        ))}
      </g>
    )
  }

  if (treatment === 'keravive') {
    return (
      <g fill="none" strokeLinecap="round">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            className="tl-ker-fibre"
            d={`M-20 ${54 + i * 44} C100 ${18 + i * 38}, 240 ${112 + i * 28}, 420 ${46 + i * 42}`}
            stroke={i % 2 ? 'rgba(245, 243, 240, 0.42)' : 'rgba(199, 217, 216, 0.44)'}
            strokeWidth={i % 2 ? '0.9' : '1.25'}
            style={{ animationDelay: `${-i * 2.4}s` }}
          />
        ))}
      </g>
    )
  }

  if (treatment === 'skinpen') {
    const dots: [number, number, number][] = []
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 7; col++) {
        dots.push([54 + col * 48, 56 + row * 56, -(row * 0.9 + col * 0.65)])
      }
    }
    return (
      <g>
        {dots.map(([cx, cy, d], i) => (
          <circle
            key={i}
            className="tl-sp-dot"
            cx={cx}
            cy={cy}
            r="1.6"
            fill="rgba(245, 243, 240, 0.85)"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </g>
    )
  }

  if (treatment === 'standard') {
    return (
      <g fill="none">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            className="tl-std-ripple"
            cx="200"
            cy="154"
            rx={34 + i * 30}
            ry={14 + i * 12}
            stroke="rgba(245, 243, 240, 0.56)"
            strokeWidth="1.05"
            style={{ animationDelay: `${-i * 3.1}s` }}
          />
        ))}
      </g>
    )
  }

  // platinum
  return (
    <g fill="none">
      <path
        className="tl-plat-band"
        d="M-30 210 Q140 84 430 164"
        stroke="rgba(245, 243, 240, 0.48)"
        strokeWidth="1.4"
      />
      <path
        className="tl-plat-band"
        d="M-30 112 Q180 232 430 68"
        stroke="rgba(199, 217, 216, 0.44)"
        strokeWidth="1.1"
        style={{ animationDelay: '-4.5s' }}
      />
    </g>
  )
}

export function TreatmentVisual({
  design,
  treatment,
  animation,
  animationsEnabled,
  alt = '',
  className = '',
  eager = false
}: {
  design: DesignId
  treatment: TreatmentId
  animation: DesignId
  animationsEnabled: boolean
  alt?: string
  className?: string
  eager?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !animationsEnabled) return
    const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const reset = () => {
      el.style.removeProperty('--px')
      el.style.removeProperty('--py')
    }
    const move = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width - 0.5) * -7
      const y = ((e.clientY - r.top) / r.height - 0.5) * -5
      el.style.setProperty('--px', `${x.toFixed(1)}px`)
      el.style.setProperty('--py', `${y.toFixed(1)}px`)
    }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', reset)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [animationsEnabled])

  return (
    <div
      ref={ref}
      className={`tlab-visual${className ? ` ${className}` : ''}`}
      data-anim={animation}
      data-motion={animationsEnabled ? 'on' : 'off'}
      data-inview={inView ? 'true' : 'false'}
    >
      <img
        className="tlab-visual-img"
        src={imageUrl(design, treatment)}
        alt={alt}
        width={960}
        height={720}
        loading={eager ? 'eager' : 'lazy'}
      />
      <div className="tlab-visual-vignette" aria-hidden="true" />
      <svg
        className="tlab-visual-overlay"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <OpticalOverlay treatment={treatment} />
      </svg>
      <div className="tlab-visual-sheen" aria-hidden="true" />
    </div>
  )
}
