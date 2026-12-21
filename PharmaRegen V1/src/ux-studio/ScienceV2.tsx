import { lazy, Suspense, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Minimize2, Plus } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments } from '../science/data'
import type { TreatmentId } from '../treatments-lab/config'
import { COPY_PACKS, SCIENCE_LAYERS } from './copy'
import type { CopyMode, ScienceConceptId } from './config'
import './science-v2.css'

const Diagram = lazy(() => import('../science/Diagram'))

export type ScienceV2Props = {
  concept: Exclude<ScienceConceptId, 'original'>
  services: Service[]
  copyMode: CopyMode
  onNavigate?: (href: string) => void
}

export function ScienceV2({ concept, services, copyMode, onNavigate }: ScienceV2Props) {
  const copy = COPY_PACKS[copyMode]
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [layer, setLayer] = useState<'plain' | 'detail' | 'evidence'>('plain')
  const [zoomed, setZoomed] = useState(false)

  const current = services[selectedIdx] || services[0]
  const id = (current?.id || 'prp') as TreatmentId
  const info = treatments[id]
  const extra = SCIENCE_LAYERS[id]

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  const pick = (i: number) => {
    setSelectedIdx(i)
    setZoomed(false)
  }

  const pct = ((selectedIdx + 1) / Math.max(1, services.length)) * 100

  return (
    <div className="pr2-page pr2-wrap">
      <div className="pr2-intro">
        <h1>{copy.scienceHeading}</h1>
        <p>{copy.scienceSubline}</p>
      </div>

      {/* Treatment switcher */}
      <div className="sc2-tabs" role="group" aria-label="Choose a treatment to explore">
        {services.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="sc2-tab"
            aria-pressed={i === selectedIdx}
            onClick={() => pick(i)}
          >
            {s.name.replace('HydraFacial ', 'HF ').replace('Facial microneedling with ', '')}
          </button>
        ))}
      </div>

      {/* S2 progress bar + prev/next */}
      {concept === 'S2' && (
        <div className="sc2-progress">
          <button
            type="button"
            className="pr2-btn-quiet"
            disabled={selectedIdx === 0}
            onClick={() => pick(Math.max(0, selectedIdx - 1))}
          >
            <ArrowLeft size={15} /> Previous
          </button>
          <div className="sc2-track" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--pr2-slate)' }}>
            {selectedIdx + 1} / {services.length}
          </span>
          <button
            type="button"
            className="pr2-btn-quiet"
            disabled={selectedIdx === services.length - 1}
            onClick={() => pick(Math.min(services.length - 1, selectedIdx + 1))}
          >
            Next <ArrowRight size={15} />
          </button>
        </div>
      )}

      {/* Existing animated Diagram.tsx preserved untouched */}
      <div className="sc2-stage-grid">
        <div className={`pr2-glass-lit sc2-diagram-card${concept === 'S3' ? ' is-bio' : ''}`}>
          <div className="sc2-diagram-head">
            <span>{['pn', 'exosomes'].includes(id) ? 'How it’s studied' : 'Proposed biological process'}</span>
            <button type="button" className="sc2-zoom-btn" onClick={() => setZoomed((z) => !z)}>
              {zoomed ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              {zoomed ? 'Reset zoom' : 'Zoom diagram'}
            </button>
          </div>
          <div className={`sc2-diagram-box${zoomed ? ' is-zoomed' : ''}`}>
            <Suspense fallback={<p style={{ padding: 16 }}>Loading illustration…</p>}>
              <Diagram key={id} id={id} variant={1} />
            </Suspense>
          </div>
          <p className="sc2-caveat">
            <strong>Important:</strong> An illustration shows the proposed mechanism — it does not prove a treatment will work for everyone.
          </p>
        </div>

        {/* 3-layer progressive disclosure panel */}
        <div className={`pr2-glass-lit sc2-panel${concept === 'S3' ? ' is-bio' : ''}`}>
          <div>
            <h2>{current?.name}</h2>
            <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--pr2-slate)' }}>
              {current?.enabled
                ? `${money(current.prices[1])} per session · ${current.minutes} min (provisional)`
                : `${money(current?.prices[1] || 0)} · Product & area unconfirmed (info only)`}
            </p>
          </div>

          {concept === 'S4' ? (
            <div className="sc2-accordion">
              <details open>
                <summary>Plain-English overview <Plus size={16} /></summary>
                <p>{extra?.plainSummary}</p>
              </details>
              <details>
                <summary>Closer look at the appointment <Plus size={16} /></summary>
                <p>{info?.experience}</p>
              </details>
              <details>
                <summary>Clinical evidence & limitations <Plus size={16} /></summary>
                <p>{info?.evidence}</p>
                <p>{info?.risks}</p>
                <div className="sc2-sources">
                  {info?.sources.map((src) => (
                    <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                      {src.title} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </details>
            </div>
          ) : (
            <>
              <div className="sc2-layer-tabs" role="group" aria-label="Explanation depth">
                <button type="button" aria-pressed={layer === 'plain'} onClick={() => setLayer('plain')}>
                  1. Simple overview
                </button>
                <button type="button" aria-pressed={layer === 'detail'} onClick={() => setLayer('detail')}>
                  2. What happens
                </button>
                <button type="button" aria-pressed={layer === 'evidence'} onClick={() => setLayer('evidence')}>
                  3. Evidence & limits
                </button>
              </div>
              <div className="sc2-layer-body" aria-live="polite">
                {layer === 'plain' && <p>{extra?.plainSummary}</p>}
                {layer === 'detail' && (
                  <>
                    <p>{info?.experience}</p>
                    <p><strong>Recovery:</strong> {info?.recovery}</p>
                  </>
                )}
                {layer === 'evidence' && (
                  <>
                    <p>{info?.evidence}</p>
                    <p><strong>Possible side effects:</strong> {info?.risks}</p>
                    <div className="sc2-sources">
                      {info?.sources.map((src) => (
                        <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                          {src.title} <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          {extra?.glossary && extra.glossary.length > 0 && (
            <div className="sc2-glossary">
              {extra.glossary.map((g) => (
                <div key={g.term} className="sc2-term">
                  <strong>{g.term}:</strong> {g.meaning}
                </div>
              ))}
            </div>
          )}

          <div className="tr2-actions">
            <a className="pr2-btn" href={`/treatments/${id}`} onClick={(e) => go(e, `/treatments/${id}`)}>
              Read treatment guide <ArrowRight size={15} />
            </a>
            <a className="pr2-btn-quiet" href="/pricing" onClick={(e) => go(e, '/pricing')}>
              Check prices
            </a>
            {current?.enabled && (
              <a className="pr2-link" href="/booking" onClick={(e) => go(e, '/booking')}>
                Book consultation <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* S5 Mechanism vs Outcome clarity cards */}
      {concept === 'S5' && (
        <div className="sc2-contrast-grid">
          <div className="pr2-glass-lit sc2-contrast-box">
            <h3>What the diagram shows (proposed mechanism)</h3>
            <p>{extra?.mechanismNote}</p>
          </div>
          <div className="pr2-glass-lit sc2-contrast-box">
            <h3>What studies tell us (clinical outcomes)</h3>
            <p>{info?.evidence}</p>
          </div>
        </div>
      )}
    </div>
  )
}
