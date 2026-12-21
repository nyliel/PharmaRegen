import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp, GitCompare } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments as scienceData } from '../science/data'
import { TreatmentVisual } from '../treatments-lab/TreatmentVisual'
import type { DesignId, TreatmentId } from '../treatments-lab/config'
import { CONCERN_GROUPS, COPY_PACKS } from './copy'
import type { CopyMode, TreatmentsConceptId } from './config'
import './treatments-v2.css'

export type TreatmentsV2Props = {
  concept: Exclude<TreatmentsConceptId, 'original'>
  services: Service[]
  images: Record<TreatmentId, DesignId>
  motion: boolean
  copyMode: CopyMode
  onNavigate?: (href: string) => void
}

export function TreatmentsV2({
  concept,
  services,
  images,
  motion,
  copyMode,
  onNavigate,
}: TreatmentsV2Props) {
  const copy = COPY_PACKS[copyMode]
  const [area, setArea] = useState<'all' | 'hair' | 'skin'>('all')
  const [concern, setConcern] = useState<string>('all')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [compareIds, setCompareIds] = useState<TreatmentId[]>([])
  const [showCompare, setShowCompare] = useState(false)

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  const toggleCompare = (id: TreatmentId) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  const activeConcern = CONCERN_GROUPS.find((c) => c.id === concern)
  const filtered = services.filter((s) => {
    if (concept === 'T5' && activeConcern) {
      return activeConcern.ids.includes(s.id as TreatmentId)
    }
    if (area === 'all') return true
    return s.category === area
  })

  const renderVisual = (s: Service, biomorphic = false) => {
    const id = s.id as TreatmentId
    const design = images[id] || 'C'
    return (
      <div className={`tr2-visual${biomorphic ? ' tr2-visual-bio' : ''}`}>
        <TreatmentVisual design={design} treatment={id} animation={design} animationsEnabled={motion} />
      </div>
    )
  }

  const renderActions = (s: Service, compact = false) => {
    const id = s.id as TreatmentId
    const selected = compareIds.includes(id)
    return (
      <div className="tr2-actions">
        <a className="pr2-btn" href={`/treatments/${s.id}`} onClick={(e) => go(e, `/treatments/${s.id}`)}>
          View guide <ArrowRight size={15} />
        </a>
        {!compact && (
          <a className="pr2-link" href="/science" onClick={(e) => go(e, '/science')}>
            How it works <ArrowUpRight size={14} />
          </a>
        )}
        <button
          type="button"
          className="tr2-compare-btn"
          aria-pressed={selected}
          onClick={() => toggleCompare(id)}
        >
          {selected ? <Check size={14} /> : <GitCompare size={14} />}
          {selected ? 'In compare' : 'Compare'}
        </button>
      </div>
    )
  }

  const renderPrice = (s: Service) => (
    <span className="tr2-price">
      {s.enabled ? (
        <>
          {money(s.prices[1])} <small>per session</small>
        </>
      ) : (
        <>
          {money(s.prices[1])} <small>info only</small>
        </>
      )}
    </span>
  )

  return (
    <div className="pr2-page pr2-wrap tr2-shell">
      <div className="pr2-intro">
        <h1>{copy.treatmentsHeading}</h1>
        <p>{copy.treatmentsSubline}</p>
      </div>

      {/* Category filter row (no redundant search bar for a 7-treatment clinic) */}
      {concept !== 'T5' && (
        <div className="pr2-filter-row">
          <div className="pr2-segments pr2-glass-frosted" role="group" aria-label="Filter treatments by area">
            {[
              ['all', `All (${services.length})`],
              ['hair', `Hair & scalp (${services.filter((s) => s.category === 'hair').length})`],
              ['skin', `Skin & face (${services.filter((s) => s.category === 'skin').length})`],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={area === val}
                onClick={() => setArea(val as 'all' | 'hair' | 'skin')}
              >
                {label}
              </button>
            ))}
          </div>
          <a className="pr2-link" href="/pricing" onClick={(e) => go(e, '/pricing')}>
            Compare all prices <ArrowUpRight size={15} />
          </a>
        </div>
      )}

      {/* T5 Concern-led discovery header (always non-diagnostic, always browseable) */}
      {concept === 'T5' && (
        <>
          <div className="tr2-concern-bar" role="group" aria-label="Browse by patient concern">
            {CONCERN_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className="tr2-concern-btn"
                aria-pressed={concern === group.id}
                onClick={() => setConcern(concern === group.id ? 'all' : group.id)}
              >
                <strong>{group.label}</strong>
                <span>{group.note}</span>
              </button>
            ))}
          </div>
          <div className="pr2-filter-row">
            <p className="tr2-disclaimer">
              {activeConcern
                ? `Showing guides linked with “${activeConcern.label}”. Only a clinical assessment can confirm suitability.`
                : 'Showing all 7 treatments. Choose a concern above if you’d like a starting point — no quiz required.'}
            </p>
            {activeConcern && (
              <button type="button" className="pr2-btn-quiet" onClick={() => setConcern('all')}>
                Show all 7
              </button>
            )}
          </div>
        </>
      )}

      {/* T1 — Refined Liquid Glass */}
      {(concept === 'T1' || concept === 'T5') && (
        <div className="tr2-t1-list">
          {filtered.map((s) => {
            const isOpen = expanded === s.id
            const info = scienceData[s.id]
            return (
              <article key={s.id} className="pr2-glass-lit tr2-t1-card">
                {renderVisual(s)}
                <div className="tr2-t1-body">
                  <div className="tr2-t1-top">
                    <div className="tr2-meta">
                      <span>{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}</span>
                      <span>{s.minutes} min</span>
                      {!s.enabled && <span>Product & area unconfirmed</span>}
                    </div>
                    {renderPrice(s)}
                  </div>
                  <h2 className="tr2-card-title">{s.name}</h2>
                  <p className="tr2-card-desc">{s.description}</p>
                  {renderActions(s)}
                  {info && (
                    <>
                      <button
                        type="button"
                        className="pr2-link"
                        style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', marginTop: 6 }}
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : s.id)}
                      >
                        {isOpen ? 'Hide quick clinical notes' : 'Quick clinical notes'}
                        {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                      {isOpen && (
                        <div className="tr2-expand">
                          <p style={{ margin: '0 0 8px' }}>
                            <strong>What we know:</strong> {info.evidence}
                          </p>
                          <p style={{ margin: 0 }}>
                            <strong>Recovery:</strong> {info.recovery}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* T2 — Liquid Glass × Biomorphic */}
      {concept === 'T2' && (
        <div className="tr2-t2-grid">
          {filtered.map((s) => (
            <article key={s.id} className="pr2-glass-lit tr2-t2-card">
              {renderVisual(s, true)}
              <div>
                <div className="tr2-t1-top">
                  <div className="tr2-meta">
                    <span>{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}</span>
                    <span>{s.minutes} min</span>
                  </div>
                  {renderPrice(s)}
                </div>
                <h2 className="tr2-card-title">{s.name}</h2>
                <p className="tr2-card-desc">{s.description}</p>
                {renderActions(s)}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* T3 — Liquid Glass × Atmospheric (compact density) */}
      {concept === 'T3' && (
        <div className="tr2-t3-grid">
          {filtered.map((s) => (
            <article key={s.id} className="pr2-glass-lit tr2-t3-card">
              {renderVisual(s)}
              <div>
                <div className="tr2-t1-top">
                  <span className="tr2-meta">{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}</span>
                  {renderPrice(s)}
                </div>
                <h2 className="tr2-card-title">{s.name}</h2>
                <p className="tr2-card-desc">{s.description}</p>
                {renderActions(s, true)}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* T4 — Compact Clinical Luxury */}
      {concept === 'T4' && (
        <div className="pr2-glass-lit tr2-t4-wrap">
          <div className="tr2-t4-head">
            <span />
            <span>Treatment</span>
            <span>Area</span>
            <span>Single</span>
            <span>3 visits</span>
            <span>6 visits</span>
            <span>Actions</span>
          </div>
          {filtered.map((s) => {
            const id = s.id as TreatmentId
            const selected = compareIds.includes(id)
            return (
              <div key={s.id} className="tr2-t4-row">
                <div className="tr2-t4-thumb">
                  <TreatmentVisual design={images[id] || 'A'} treatment={id} animation={images[id] || 'A'} animationsEnabled={motion} />
                </div>
                <div className="tr2-t4-cell">
                  <strong style={{ display: 'block', fontSize: 15.5 }}>{s.name}</strong>
                  <span style={{ fontSize: 13, color: 'var(--pr2-muted)' }}>
                    {s.minutes} min{!s.enabled ? ' · Info only' : ''}
                  </span>
                </div>
                <span className="tr2-t4-cell" style={{ fontSize: 13.5, color: 'var(--pr2-muted)' }}>
                  {s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}
                </span>
                <span className="tr2-t4-cell" style={{ fontWeight: 600 }}>{money(s.prices[1])}</span>
                <span className="tr2-t4-cell">{s.prices[3] ? money(s.prices[3]) : '—'}</span>
                <span className="tr2-t4-cell">{s.prices[6] ? money(s.prices[6]) : '—'}</span>
                <div className="tr2-t4-cell" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a className="pr2-btn" href={`/treatments/${s.id}`} onClick={(e) => go(e, `/treatments/${s.id}`)}>
                    Guide
                  </a>
                  <button
                    type="button"
                    className="tr2-compare-btn"
                    aria-pressed={selected}
                    onClick={() => toggleCompare(id)}
                  >
                    {selected ? 'Added' : 'Compare'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* T6 — Signature Hybrid (Curated Hair & Skin chapters) */}
      {concept === 'T6' &&
        (['hair', 'skin'] as const)
          .filter((cat) => area === 'all' || area === cat)
          .map((cat) => {
            const group = filtered.filter((s) => s.category === cat)
            if (!group.length) return null
            return (
              <section key={cat} className="tr2-chapter">
                <div className="tr2-chapter-head">
                  <h2>{cat === 'hair' ? 'Hair & scalp treatments' : 'Skin & facial treatments'}</h2>
                  <p>
                    {cat === 'hair'
                      ? 'Options for scalp condition and thinning hair — start with your GP if hair loss is new.'
                      : 'Non-surgical options for skin texture, hydration and surface care.'}
                  </p>
                </div>
                <div className="tr2-t6-grid">
                  {group.map((s, idx) => (
                    <article
                      key={s.id}
                      className={`pr2-glass-lit tr2-t6-card${idx === 0 ? ' is-wide' : ''}`}
                    >
                      {renderVisual(s, idx === 1)}
                      <div>
                        <div className="tr2-t1-top">
                          <div className="tr2-meta">
                            <span>{s.minutes} min</span>
                            {!s.enabled && <span>Information only</span>}
                          </div>
                          {renderPrice(s)}
                        </div>
                        <h3 className="tr2-card-title">{s.name}</h3>
                        <p className="tr2-card-desc">{s.description}</p>
                        {renderActions(s)}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )
          })}

      {/* Lightweight 2-treatment compare dock & panel */}
      {compareIds.length > 0 && (
        <div className="pr2-glass-frosted tr2-compare-dock" role="region" aria-label="Treatment comparison bar">
          <span style={{ fontSize: 14, fontWeight: 500 }}>
            Comparing {compareIds.length}/2:{' '}
            {compareIds.map((id) => services.find((s) => s.id === id)?.name).join(' vs ')}
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="pr2-btn" onClick={() => setShowCompare((v) => !v)}>
              {showCompare ? 'Hide comparison' : 'View side by side'}
            </button>
            <button
              type="button"
              className="pr2-btn-quiet"
              onClick={() => {
                setCompareIds([])
                setShowCompare(false)
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {showCompare && compareIds.length > 0 && (
        <div className="pr2-glass-elevated tr2-compare-grid">
          {compareIds.map((id) => {
            const s = services.find((x) => x.id === id)
            const info = scienceData[id]
            if (!s) return null
            return (
              <div key={id} className="tr2-compare-col">
                <h3>{s.name}</h3>
                {renderPrice(s)}
                <dl>
                  <dt>Category</dt>
                  <dd>{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}</dd>
                  <dt>Appointment length</dt>
                  <dd>{s.minutes} minutes (provisional)</dd>
                  <dt>What the evidence shows</dt>
                  <dd>{info?.evidence}</dd>
                  <dt>Recovery</dt>
                  <dd>{info?.recovery}</dd>
                </dl>
                <div className="tr2-actions">
                  <a className="pr2-btn" href={`/treatments/${s.id}`} onClick={(e) => go(e, `/treatments/${s.id}`)}>
                    Open full guide
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
