import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Maximize2, Minimize2 } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments } from '../science/data'
import { SCIENCE_LAYERS, SITE_COPY, type TreatmentKey } from './copy'
import './science-page.css'

const Diagram = lazy(() => import('../science/Diagram'))

export function SciencePage({ services }: { services: Service[] }) {
  const [ready, setReady] = useState(false)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [layer, setLayer] = useState<'plain' | 'detail' | 'evidence'>('plain')
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  const current = services[selectedIdx] || services[0]
  const id = (current?.id || 'prp') as TreatmentKey
  const info = treatments[id]
  const extra = SCIENCE_LAYERS[id]

  return (
    <section className="pr-canvas pr-canvas-bio">
      <div className="pr-inner">
        <div className="pr-page-intro">
          <h1>{SITE_COPY.scienceHeading}</h1>
          <p>{SITE_COPY.scienceSubline}</p>
        </div>

        <div className="s3-tabs" role="group" aria-label="Choose a treatment to explore">
          {services.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="s3-tab"
              aria-pressed={i === selectedIdx}
              onClick={() => {
                setSelectedIdx(i)
                setZoomed(false)
              }}
            >
              {s.name.replace('HydraFacial ', 'HF ').replace('Facial microneedling with ', '')}
            </button>
          ))}
        </div>

        <div className="s3-grid">
          <div className="pr-lit s3-card">
            <div className="s3-head">
              <span>{['pn', 'exosomes'].includes(id) ? 'How it’s studied' : 'Proposed biological process'}</span>
              <button type="button" className="s3-zoom" onClick={() => setZoomed((z) => !z)}>
                {zoomed ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                {zoomed ? 'Reset zoom' : 'Zoom diagram'}
              </button>
            </div>
            <div className={`s3-diagram-box${zoomed ? ' is-zoomed' : ''}`}>
              {ready && (
                <Suspense fallback={<p style={{ padding: 16 }}>Loading illustration…</p>}>
                  <Diagram key={id} id={id} variant={1} />
                </Suspense>
              )}
            </div>
            <p className="s3-caveat">
              <strong>Important:</strong> An illustration shows the proposed mechanism — it does not prove a treatment will work for everyone.
            </p>
          </div>

          <div className="pr-lit s3-card s3-panel">
            <div>
              <h2>{current?.name}</h2>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--pr-slate)' }}>
                {current?.enabled
                  ? `${money(current.prices[1])} per session · ${current.minutes} min (provisional)`
                  : `${money(current?.prices[1] || 0)} · Product & area unconfirmed (info only)`}
              </p>
            </div>

            <div className="s3-layers" role="group" aria-label="Explanation depth">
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

            <div className="s3-body" aria-live="polite">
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
                  <div className="s3-sources">
                    {info?.sources.map((src) => (
                      <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                        {src.title} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>

            {extra?.glossary?.length > 0 && (
              <div className="s3-glossary">
                {extra.glossary.map((g) => (
                  <div key={g.term} className="s3-term">
                    <strong>{g.term}:</strong> {g.meaning}
                  </div>
                ))}
              </div>
            )}

            <div className="s3-actions">
              <a className="pr-cta-btn" href={`/treatments/${id}`}>
                Read treatment guide <ArrowRight size={14} />
              </a>
              <a className="pr-cta-quiet" href="/pricing">
                Check prices
              </a>
              {current?.enabled && (
                <a className="pr-inline-link" href="/booking">
                  Book consultation <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
