import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { money, type Service } from '../catalog'
import { COPY_PACKS } from './copy'
import type { CopyMode, PricingConceptId } from './config'
import './pricing-v2.css'

export type PricingV2Props = {
  concept: Exclude<PricingConceptId, 'original'>
  services: Service[]
  copyMode: CopyMode
  onNavigate?: (href: string) => void
}

function preselect(t: string, n: string) {
  return () => {
    try {
      sessionStorage.setItem('pr-choice', JSON.stringify({ t, n }))
    } catch {
      // Booking still allows manual choice
    }
  }
}

export function PricingV2({ concept, services, copyMode, onNavigate }: PricingV2Props) {
  const copy = COPY_PACKS[copyMode]
  const [filter, setFilter] = useState<'all' | 'hair' | 'skin'>('all')

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  const renderLedger = (list: Service[], title?: string, bio = false) => (
    <section className={`pr2-glass-lit pc2-panel${bio ? ' is-bio' : ''}`}>
      {title && <h2>{title}</h2>}
      <div className="pc2-table-head">
        <span>Treatment</span>
        <span>Single session</span>
        <span>3 visits (total)</span>
        <span>6 visits (total)</span>
        <span>Next step</span>
      </div>
      {list.map((s) => (
        <div key={s.id} className="pc2-row">
          <div className="pc2-name">
            <a href={`/treatments/${s.id}`} onClick={(e) => go(e, `/treatments/${s.id}`)}>
              {s.name}
            </a>
            <small>
              {s.minutes} min (provisional)
              {s.consult ? ' · Consultation required' : ''}
              {!s.enabled ? ' · Product and area unconfirmed — info only' : ''}
            </small>
          </div>
          {[1, 3, 6].map((n) =>
            s.prices[n] ? (
              <a
                key={n}
                className="pc2-price-cell"
                href={s.enabled ? '/booking' : `/treatments/${s.id}`}
                onClick={(e) => {
                  if (s.enabled) preselect(s.id, String(n))()
                  go(e, s.enabled ? '/booking' : `/treatments/${s.id}`)
                }}
              >
                {money(s.prices[n])}
              </a>
            ) : (
              <span key={n} className="pc2-empty">—</span>
            )
          )}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              className={s.enabled ? 'pr2-btn' : 'pr2-btn-quiet'}
              href={s.enabled ? '/booking' : `/treatments/${s.id}`}
              onClick={(e) => {
                if (s.enabled) preselect(s.id, '1')()
                go(e, s.enabled ? '/booking' : `/treatments/${s.id}`)
              }}
            >
              {s.enabled ? 'Book' : 'Read guide'}
            </a>
          </div>
        </div>
      ))}
    </section>
  )

  const filtered = services.filter((s) => filter === 'all' || s.category === filter)
  const hair = services.filter((s) => s.category === 'hair')
  const skin = services.filter((s) => s.category === 'skin')

  return (
    <div className="pr2-page pr2-wrap">
      <div className="pr2-intro">
        <h1>{copy.pricingHeading}</h1>
        <p>{copy.pricingSubline}</p>
      </div>

      {concept === 'P3' && (
        <div className="pr2-filter-row">
          <div className="pr2-segments pr2-glass-frosted" role="group" aria-label="Filter prices by area">
            {[
              ['all', `All (${services.length})`],
              ['hair', `Hair & scalp (${hair.length})`],
              ['skin', `Skin & face (${skin.length})`],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={filter === val}
                onClick={() => setFilter(val as 'all' | 'hair' | 'skin')}
              >
                {label}
              </button>
            ))}
          </div>
          <a className="pr2-link" href="/science" onClick={(e) => go(e, '/science')}>
            See the evidence first <ArrowUpRight size={15} />
          </a>
        </div>
      )}

      {(concept === 'P1' || concept === 'P4') && (
        <div className="pc2-grid">
          {renderLedger(hair, 'Hair & scalp')}
          {renderLedger(skin, 'Skin & face')}
        </div>
      )}

      {concept === 'P3' && <div className="pc2-grid">{renderLedger(filtered)}</div>}

      {concept === 'P2' && (
        <div className="pc2-cards">
          {services.map((s) => (
            <article key={s.id} className="pr2-glass-lit pc2-card">
              <div>
                <span className="pr2-note">{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'} · {s.minutes} min</span>
                <h2 style={{ margin: '4px 0 6px', fontSize: '1.28rem' }}>{s.name}</h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--pr2-muted)', lineHeight: 1.5 }}>
                  {s.enabled ? s.description : 'Product and area unconfirmed — listed for information only.'}
                </p>
              </div>
              <div className="pc2-card-prices">
                {Object.entries(s.prices).map(([n, price]) => (
                  <a
                    key={n}
                    className="pc2-rate-pill"
                    href={s.enabled ? '/booking' : `/treatments/${s.id}`}
                    onClick={(e) => {
                      if (s.enabled) preselect(s.id, n)()
                      go(e, s.enabled ? '/booking' : `/treatments/${s.id}`)
                    }}
                  >
                    <span>{n === '1' ? 'Single session' : `${n} visits total`}</span>
                    <strong>{money(price)}</strong>
                  </a>
                ))}
              </div>
              <div className="tr2-actions">
                <a className="pr2-link" href={`/treatments/${s.id}`} onClick={(e) => go(e, `/treatments/${s.id}`)}>
                  Read treatment guide <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Ethical transparency & consultation policy */}
      <section className="pr2-glass-lit pc2-policy" aria-label="Before you book">
        <div>
          <h3>No obligation to buy a course</h3>
          <p>Every treatment lists a single-session price. Multi-visit figures show the full total upfront — never a monthly teaser.</p>
        </div>
        <div>
          <h3>Clinical assessment comes first</h3>
          <p>Booking a consultation lets you discuss suitability, risks and alternatives with zero pressure to go ahead on the day.</p>
        </div>
        <div>
          <h3>Provisional status</h3>
          <p>All prices shown are provisional pounds sterling. Exosomes remain information-only until product and treatment area are confirmed.</p>
        </div>
      </section>
    </div>
  )
}
