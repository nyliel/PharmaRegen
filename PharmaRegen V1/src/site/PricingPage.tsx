import { money, type Service } from '../catalog'
import { SITE_COPY } from './copy'
import './pricing-page.css'

function preselect(t: string, n: string) {
  return () => {
    try {
      sessionStorage.setItem('pr-choice', JSON.stringify({ t, n }))
    } catch {
      // Booking still offers manual selection
    }
  }
}

export function PricingPage({ services }: { services: Service[] }) {
  const hair = services.filter((s) => s.category === 'hair')
  const skin = services.filter((s) => s.category === 'skin')

  const renderGroup = (title: string, list: Service[]) => (
    <section className="pr-lit p4-panel">
      <h2>{title}</h2>
      <div className="p4-head">
        <span>Treatment</span>
        <span>Single session</span>
        <span>3 visits (total)</span>
        <span>6 visits (total)</span>
        <span>Next step</span>
      </div>
      {list.map((s) => (
        <div key={s.id} className="p4-row">
          <div className="p4-name">
            <a href={`/treatments/${s.id}`}>{s.name}</a>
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
                className="p4-rate"
                aria-label={`${s.name}, ${n === 1 ? '1 session' : `${n} sessions`} ${money(s.prices[n])}`}
                onClick={s.enabled ? preselect(s.id, String(n)) : undefined}
                href={s.enabled ? '/booking' : `/treatments/${s.id}`}
              >
                {money(s.prices[n])}
              </a>
            ) : (
              <span key={n} className="p4-dash">—</span>
            )
          )}
          <div>
            <a
              className={s.enabled ? 'pr-cta-btn' : 'pr-cta-quiet'}
              onClick={s.enabled ? preselect(s.id, '1') : undefined}
              href={s.enabled ? '/booking' : `/treatments/${s.id}`}
            >
              {s.enabled ? 'Book' : 'Read guide'}
            </a>
          </div>
        </div>
      ))}
    </section>
  )

  return (
    <section className="pr-canvas pr-canvas-sig">
      <div className="pr-inner">
        <div className="pr-page-intro">
          <h1>{SITE_COPY.pricingHeading}</h1>
          <p>{SITE_COPY.pricingSubline}</p>
        </div>

        <div className="p4-grid">
          {renderGroup('Hair & scalp', hair)}
          {renderGroup('Skin & face', skin)}
        </div>

        <section className="pr-lit p4-policy" aria-label="Before you book">
          <div>
            <h3>No obligation to buy a course</h3>
            <p>Every treatment lists a single-session price. Multi-visit figures show the full total upfront.</p>
          </div>
          <div>
            <h3>Clinical assessment comes first</h3>
            <p>Booking a consultation gives you space to discuss suitability, risks and alternatives before deciding.</p>
          </div>
          <div>
            <h3>Provisional status</h3>
            <p>Prices shown are provisional pounds sterling. Exosomes remain information-only until product and area are confirmed.</p>
          </div>
        </section>
      </div>
    </section>
  )
}
