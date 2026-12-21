import { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments } from '../science/data'
import { TreatmentVisual } from '../treatments-lab/TreatmentVisual'
import type { DesignId, TreatmentId } from '../treatments-lab/config'

const Diagram = lazy(() => import('../science/Diagram'))

export type DetailV2Props = {
  service: Service
  imageDesign: DesignId
  motion: boolean
  onNavigate?: (href: string) => void
}

export function DetailV2({ service: s, imageDesign, motion, onNavigate }: DetailV2Props) {
  const id = s.id as TreatmentId
  const info = treatments[id]
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  return (
    <div className="pr2-page pr2-wrap">
      <a className="pr2-link" href="/treatments" onClick={(e) => go(e, '/treatments')} style={{ marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to all treatments
      </a>

      <section className="pr2-glass-lit dt2-hero">
        <div>
          <span className="pr2-note">{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'} · {s.minutes} min (provisional)</span>
          <h1 style={{ margin: '8px 0 12px', font: '500 clamp(2rem, 3.6vw, 3rem)/1.08 var(--pr2-sans)', letterSpacing: '-0.032em' }}>
            {s.name}
          </h1>
          <p style={{ margin: '0 0 10px', fontSize: 16, lineHeight: 1.6, color: 'var(--pr2-ink)' }}>{s.description}</p>
          <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.6, color: 'var(--pr2-muted)' }}>{info?.intro}</p>
          <div className="tr2-actions">
            <a
              className="pr2-btn"
              href={s.enabled ? '/booking' : '/pricing'}
              onClick={(e) => go(e, s.enabled ? '/booking' : '/pricing')}
            >
              {s.enabled ? `Book consultation · ${money(s.prices[1])}` : `Info only · ${money(s.prices[1])}`}
              <ArrowRight size={15} />
            </a>
            <a className="pr2-btn-quiet" href="/science" onClick={(e) => go(e, '/science')}>
              Explore science diagram
            </a>
          </div>
        </div>
        <div className="dt2-img">
          <TreatmentVisual design={imageDesign} treatment={id} animation={imageDesign} animationsEnabled={motion} />
        </div>
      </section>

      <div className="dt2-cols">
        <section className="pr2-glass-lit dt2-panel">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.35rem' }}>
            {['pn', 'exosomes'].includes(id) ? 'How it’s studied' : 'How it works'}
          </h2>
          <div className="sc2-diagram-box">
            <Suspense fallback={<p style={{ padding: 12 }}>Loading illustration…</p>}>
              <Diagram key={id} id={id} variant={1} />
            </Suspense>
          </div>
          <p className="sc2-caveat">
            An illustration shows the proposed mechanism — it does not guarantee a particular outcome.
          </p>

          <div className="sc2-accordion" style={{ marginTop: 18 }}>
            {[
              ['During your visit', info?.experience],
              ['Possible benefits', info?.benefits],
              ['How strong is the evidence?', info?.evidence],
              ['Who should seek advice first?', info?.suitability],
              ['Possible side effects', info?.risks],
              ['Recovery', info?.recovery],
            ].map(([q, a], i) => (
              <details key={q as string} open={i === 0 || i === 2}>
                <summary>{q} <Plus size={16} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="pr2-glass-lit dt2-panel">
          <h2 style={{ margin: '0 0 12px', fontSize: '1.25rem' }}>
            {s.enabled ? 'Appointment options' : 'Status: information only'}
          </h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {Object.entries(s.prices).map(([n, p]) => (
              <a
                key={n}
                href={s.enabled ? '/booking' : '/treatments'}
                onClick={(e) => go(e, s.enabled ? '/booking' : '/treatments')}
                className="hm2-finder-item"
              >
                <div>
                  <strong>{n === '1' ? 'Single session' : `${n} visits (total)`}</strong>
                  <small>{money(p)} provisional</small>
                </div>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
          <p style={{ margin: '14px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--pr2-muted)' }}>
            {s.consult ? 'Initial consultation required. ' : ''}
            Suitability and consent are discussed separately before any treatment.
          </p>
          {info?.sources?.length > 0 && (
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--pr2-border)' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 14 }}>Further reading</h3>
              <div className="sc2-sources">
                {info.sources.map((src) => (
                  <a key={src.url} href={src.url} target="_blank" rel="noreferrer">
                    {src.title} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
