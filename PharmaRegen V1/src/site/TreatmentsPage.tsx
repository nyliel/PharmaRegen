import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, GitCompare, X } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments as scienceData } from '../science/data'
import { SITE_COPY, treatmentPhoto } from './copy'
import './treatments-page.css'

export function TreatmentsPage({
  services,
  initialCategory = 'all',
}: {
  services: Service[]
  initialCategory?: 'all' | 'hair' | 'skin'
}) {
  const [area, setArea] = useState<'all' | 'hair' | 'skin'>(initialCategory)
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setArea(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    if (!compareOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCompareOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [compareOpen])

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((x) => x !== id)
        if (!next.length) setCompareOpen(false)
        return next
      }
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  const hairCount = services.filter((s) => s.category === 'hair').length
  const skinCount = services.filter((s) => s.category === 'skin').length
  const filtered = services.filter((s) => area === 'all' || s.category === area)

  return (
    <section className="pr-canvas pr-canvas-atm">
      <div className="pr-inner">
        <div className="pr-page-intro">
          <h1>{SITE_COPY.treatmentsHeading}</h1>
          <p>{SITE_COPY.treatmentsSubline}</p>
        </div>

        <div className="pr-filter-bar">
          <div className="pr-seg pr-frosted" role="group" aria-label="Filter treatments by area">
            <button type="button" aria-pressed={area === 'all'} onClick={() => setArea('all')}>
              All ({services.length})
            </button>
            <button type="button" aria-pressed={area === 'hair'} onClick={() => setArea('hair')}>
              Hair & scalp ({hairCount})
            </button>
            <button type="button" aria-pressed={area === 'skin'} onClick={() => setArea('skin')}>
              Skin & face ({skinCount})
            </button>
          </div>
          <a className="pr-inline-link" href="/pricing">
            Compare all prices <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="t3-grid">
          {filtered.map((s) => {
            const selected = compareIds.includes(s.id)
            return (
              <article key={s.id} className="pr-lit t3-card">
                <div className="t3-thumb">
                  <img
                    src={treatmentPhoto(s.id)}
                    alt=""
                    loading="lazy"
                    style={{ viewTransitionName: `photo-${s.id}` }}
                  />
                </div>
                <div className="t3-body">
                  <div className="t3-top">
                    <span className="t3-meta">
                      {s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'} · {s.minutes} min
                    </span>
                    <span className="t3-price">
                      {money(s.prices[1])} <small>{s.enabled ? 'per session' : 'info only'}</small>
                    </span>
                  </div>
                  <h2>{s.name}</h2>
                  <p className="t3-desc">{s.description}</p>
                  {!s.enabled && (
                    <p className="t3-status">Product and area unconfirmed — listed for information only.</p>
                  )}
                  <div className="t3-actions">
                    <a className="pr-cta-btn" href={`/treatments/${s.id}`}>
                      View guide <ArrowRight size={14} />
                    </a>
                    <button
                      type="button"
                      className="t3-compare-btn"
                      aria-pressed={selected}
                      onClick={() => toggleCompare(s.id)}
                    >
                      {selected ? <Check size={14} /> : <GitCompare size={14} />}
                      {selected ? 'Selected' : 'Compare'}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {compareIds.length > 0 && (
          <div className="pr-frosted t3-compare-dock" role="region" aria-label="Selected treatments to compare">
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--pr-ink)' }}>
              {compareIds.length}/2 selected:{' '}
              {compareIds.map((id) => services.find((s) => s.id === id)?.name).join(' vs ')}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="pr-cta-btn"
                aria-expanded={compareOpen}
                onClick={() => {
                  const next = !compareOpen
                  setCompareOpen(next)
                  if (next) setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40)
                }}
              >
                {compareOpen ? 'Hide comparison' : 'Compare side by side'}
              </button>
              <button
                type="button"
                className="pr-cta-quiet"
                onClick={() => {
                  setCompareIds([])
                  setCompareOpen(false)
                }}
              >
                <X size={14} /> Clear
              </button>
            </div>
          </div>
        )}

        {compareOpen && compareIds.length > 0 && (
          <div ref={panelRef} className="pr-lit t3-compare-panel" role="region" aria-label="Treatment comparison details">
            {compareIds.map((id) => {
              const s = services.find((x) => x.id === id)
              const info = scienceData[id]
              if (!s) return null
              return (
                <div key={id} className="t3-compare-col">
                  <div className="t3-top">
                    <h3>{s.name}</h3>
                    <button
                      type="button"
                      className="pr-cta-quiet"
                      style={{ minHeight: 36, padding: '0 12px', fontSize: 12.5 }}
                      onClick={() => toggleCompare(id)}
                      aria-label={`Remove ${s.name} from comparison`}
                    >
                      <X size={13} /> Remove
                    </button>
                  </div>
                  <p style={{ margin: '2px 0 0', fontWeight: 600, color: 'var(--pr-petrol)' }}>
                    {money(s.prices[1])} {s.enabled ? 'per session' : '— information only'}
                  </p>
                  <dl>
                    <dt>Area & duration</dt>
                    <dd>{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'} · {s.minutes} min (provisional)</dd>
                    <dt>Evidence summary</dt>
                    <dd>{info?.evidence}</dd>
                    <dt>Possible side effects & recovery</dt>
                    <dd>{info?.risks} {info?.recovery}</dd>
                  </dl>
                  <a className="pr-cta-btn" href={`/treatments/${s.id}`}>
                    Read full guide <ArrowRight size={14} />
                  </a>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
