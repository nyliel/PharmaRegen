import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react'
import { money, type Service } from '../catalog'
import { treatments } from '../science/data'
import { TurningLeaf } from '../TurningLeaf'
import { TreatmentVisual } from './TreatmentVisual'
import {
  TREATMENT_DIRECTION,
  preselectBooking,
  type CompositionConfig,
  type TreatmentId
} from './config'
import './layouts.css'

type CategoryFilter = 'all' | 'hair' | 'skin'

function useTreatmentDiscovery(services: Service[]) {
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return services.filter((s) => {
      if (category !== 'all' && s.category !== category) return false
      if (!q) return true
      const info = treatments[s.id]
      return `${s.name} ${s.description} ${info?.intro ?? ''}`.toLowerCase().includes(q)
    })
  }, [services, category, query])
  const reset = () => {
    setCategory('all')
    setQuery('')
  }
  return { category, setCategory, query, setQuery, filtered, reset }
}

function FilterBar({
  category,
  setCategory,
  query,
  setQuery,
  total,
  shown
}: {
  category: CategoryFilter
  setCategory: (c: CategoryFilter) => void
  query: string
  setQuery: (q: string) => void
  total: number
  shown: number
}) {
  return (
    <div className="tl-controls">
      <div className="tl-pills" role="group" aria-label="Filter treatments by area">
        {([
          ['all', `All (${total})`],
          ['hair', 'Hair & scalp'],
          ['skin', 'Skin & face']
        ] as [CategoryFilter, string][]).map(([val, label]) => (
          <button
            key={val}
            type="button"
            className="tl-pill"
            aria-pressed={category === val}
            onClick={() => setCategory(val)}
          >
            {label}
          </button>
        ))}
      </div>
      <label className="tl-search-wrap" aria-label="Search treatments">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          placeholder={`Search ${shown} treatment${shown === 1 ? '' : 's'}…`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
    </div>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="tl-empty">
      <h3>No treatments match your filter</h3>
      <p>Try clearing your search or viewing both hair &amp; scalp and skin &amp; face options.</p>
      <button type="button" className="tl-btn-primary" onClick={onReset}>
        Show all treatments
      </button>
    </div>
  )
}

function BookingStrip() {
  return (
    <section className="tl-cta-strip" aria-label="Next steps">
      <div>
        <h2>Not sure where to begin?</h2>
        <p>Compare options side by side or arrange a consultation to discuss suitability and evidence.</p>
      </div>
      <div className="tl-cta-actions">
        <a className="tl-btn-ghost" href="/compare">
          Compare treatments <ArrowRight size={16} aria-hidden="true" />
        </a>
        <a className="tl-btn-primary" href="/booking">
          Book appointment <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function serviceMeta(s: Service) {
  return s.enabled ? `${money(s.prices[1])} per session` : 'Information only'
}

function asTid(id: string): TreatmentId {
  return (id in TREATMENT_DIRECTION ? id : 'prp') as TreatmentId
}

export function TreatmentsPageLayout({
  services,
  config
}: {
  services: Service[]
  config: CompositionConfig
}) {
  const { layout, animation, images, animationsEnabled } = config
  const discovery = useTreatmentDiscovery(services)
  const { filtered, reset, category, setCategory, query, setQuery } = discovery
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [spotlightId, setSpotlightId] = useState<string>(services[0]?.id || 'prp')
  const [labOnlyBookable, setLabOnlyBookable] = useState(false)

  const activeSpotlight =
    filtered.find((s) => s.id === spotlightId) || filtered[0] || services[0]

  const vis = (s: Service, className: string, eager = false) => {
    const tid = asTid(s.id)
    return (
      <TreatmentVisual
        design={images[tid]}
        treatment={tid}
        animation={animation}
        animationsEnabled={animationsEnabled}
        className={className}
        eager={eager}
      />
    )
  }

  /* Design J — Signature Brand Experience */
  if (layout === 'J') {
    const featured = filtered[0]
    const rest = filtered.slice(1)
    return (
      <div className="tl-page tl-j-wrap" data-layout="J">
        <section className="tl-j-horizon">
          <TurningLeaf glass />
          <div className="tl-eyebrow">PharmaRegen · Treatments</div>
          <h1>Renewal, guided by evidence.</h1>
          <p>
            Explore hair, scalp and skin treatments with clear pricing, conceptual visuals and transparent clinical notes.
          </p>
        </section>
        <div className="tl-j-body">
          <div className="tl-j-portals" role="group" aria-label="Choose a treatment area">
            {([
              ['hair', 'Hair & scalp', 'Thinning hair, scalp cleansing and injectable research reviews'],
              ['skin', 'Skin & face', 'Texture, hydration and multi-stage facial options']
            ] as const).map(([cat, title, desc]) => (
              <button
                key={cat}
                type="button"
                className="tl-j-portal"
                aria-pressed={category === cat}
                onClick={() => setCategory(category === cat ? 'all' : cat)}
              >
                <div>
                  <h2>{title}</h2>
                  <p>{desc}</p>
                </div>
                <ArrowUpRight size={24} aria-hidden="true" />
              </button>
            ))}
          </div>

          <FilterBar
            category={category}
            setCategory={setCategory}
            query={query}
            setQuery={setQuery}
            total={services.length}
            shown={filtered.length}
          />

          {!filtered.length ? (
            <EmptyState onReset={reset} />
          ) : (
            <>
              {featured && (
                <article className="tl-j-featured">
                  {vis(featured, 'tl-j-featured-media', true)}
                  <div className="tl-j-featured-copy">
                    <span className="tl-tag">
                      Featured · {featured.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}
                    </span>
                    <h2>{featured.name}</h2>
                    <p>{featured.description}</p>
                    <p>{treatments[featured.id]?.intro}</p>
                    <div className="tl-price-line">
                      {serviceMeta(featured)}
                      {featured.enabled && <small>· {featured.minutes} min</small>}
                    </div>
                    <div className="tl-cta-actions">
                      <a className="tl-btn-ghost" href={`/treatments/${featured.id}`}>
                        Treatment guide <ArrowRight size={16} aria-hidden="true" />
                      </a>
                      {featured.enabled && (
                        <a
                          className="tl-btn-primary"
                          href="/booking"
                          onClick={preselectBooking(featured.id, '1')}
                        >
                          Book session <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )}
              {rest.length > 0 && (
                <div className="tl-j-grid">
                  {rest.map((s) => (
                    <a key={s.id} href={`/treatments/${s.id}`} className="tl-a-card">
                      {vis(s, 'tl-a-media')}
                      <div className="tl-a-body">
                        <div className="tl-a-meta">
                          <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                            {s.enabled ? (s.category === 'hair' ? 'Hair & scalp' : 'Skin & face') : 'Information only'}
                          </span>
                          <span className="tl-price-line">{s.minutes} min</span>
                        </div>
                        <h2>{s.name}</h2>
                        <p>{s.description}</p>
                        <div className="tl-a-foot">
                          <span className="tl-price-line">{serviceMeta(s)}</span>
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
          <BookingStrip />
        </div>
      </div>
    )
  }

  /* Design B — Immersive Bento Grid */
  if (layout === 'B') {
    const spanClass = (i: number) => {
      if (i === 0) return 'tl-b-tile tl-b-tile--wide'
      if (i === 1) return 'tl-b-tile tl-b-tile--tall'
      if (i === 5) return 'tl-b-tile tl-b-tile--half'
      if (i === 6) return 'tl-b-tile tl-b-tile--half'
      return 'tl-b-tile'
    }
    return (
      <div className="tl-page" data-layout="B">
        <header className="tl-b-hero">
          <div>
            <div className="tl-eyebrow">Curated Index</div>
            <h1>All treatments</h1>
            <p className="tl-lead">
              A closer look at our seven hair, scalp and skin options — each paired with independent evidence notes.
            </p>
          </div>
          <a className="tl-btn-primary" href="/compare">
            Compare side by side <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="tl-b-grid">
            {filtered.map((s, i) => (
              <a key={s.id} href={`/treatments/${s.id}`} className={spanClass(i)}>
                {vis(s, '', i < 2)}
                <div className="tl-b-copy">
                  <span className="tl-tag">
                    {s.enabled ? (s.category === 'hair' ? 'Hair & scalp' : 'Skin & face') : 'Information only'}
                  </span>
                  <h2>{s.name}</h2>
                  <p>{s.description}</p>
                  <div className="tl-b-foot">
                    <span>{serviceMeta(s)}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </div>
                </div>
              </a>
            ))}
            {category === 'all' && !query && (
              <a href="/booking" className="tl-b-compare">
                <div>
                  <span className="tl-tag" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
                    First visit
                  </span>
                  <h2 style={{ marginTop: 16 }}>Start with a consultation.</h2>
                  <p style={{ marginTop: 10 }}>
                    Bring your questions and explore suitability, risks and alternatives with a clinician.
                  </p>
                </div>
                <span className="tl-link-row" style={{ color: '#c7d9d8' }}>
                  Check availability <ArrowRight size={16} aria-hidden="true" />
                </span>
              </a>
            )}
          </div>
        )}
      </div>
    )
  }

  /* Design C — Liquid Glass */
  if (layout === 'C') {
    return (
      <div className="tl-page" data-layout="C">
        <header className="tl-c-hero">
          <div className="tl-eyebrow">PharmaRegen · Treatments</div>
          <h1>Clarity through the layers</h1>
          <p className="tl-lead">
            Translucent summaries and calm visual studies for every hair, scalp and skin option.
          </p>
        </header>
        <div className="tl-c-dock">
          <div className="tl-pills" role="group" aria-label="Filter treatments">
            {([
              ['all', 'All'],
              ['hair', 'Hair & scalp'],
              ['skin', 'Skin & face']
            ] as const).map(([val, label]) => (
              <button
                key={val}
                type="button"
                className="tl-pill"
                aria-pressed={category === val}
                onClick={() => setCategory(val)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="tl-search-wrap" aria-label="Search treatments">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search treatments…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="tl-c-stack">
            {filtered.map((s, i) => {
              const isOpen = expandedId === s.id
              return (
                <article key={s.id} className="tl-c-card">
                  {vis(s, 'tl-c-media', i < 2)}
                  <div className="tl-c-body">
                    <div className="tl-a-meta">
                      <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                        {s.enabled ? (s.category === 'hair' ? 'Hair & scalp' : 'Skin & face') : 'Information only'}
                      </span>
                      <span className="tl-price-line">{serviceMeta(s)}</span>
                    </div>
                    <h2>{s.name}</h2>
                    <p>{s.description}</p>
                    {isOpen && (
                      <div className="tl-c-more">
                        <p><strong>What evidence shows:</strong> {treatments[s.id]?.evidence}</p>
                      </div>
                    )}
                    <div className="tl-c-actions">
                      <button
                        type="button"
                        className="tl-btn-ghost"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedId(isOpen ? null : s.id)}
                      >
                        {isOpen ? 'Hide summary' : 'Quick evidence'}
                      </button>
                      <a className="tl-btn-primary" href={`/treatments/${s.id}`}>
                        Full guide <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design D — Luxury Editorial */
  if (layout === 'D') {
    return (
      <div className="tl-page" data-layout="D">
        <header className="tl-d-hero">
          <div className="tl-eyebrow">Treatments Monograph</div>
          <h1>
            Seven approaches to <em>renewal</em>.
          </h1>
          <p className="tl-lead">
            Presented with equal weight, clear provisional pricing and honest clinical context.
          </p>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="tl-d-chapters">
            {filtered.map((s, i) => (
              <article key={s.id} className="tl-d-row">
                {vis(s, 'tl-d-media', i === 0)}
                <div className="tl-d-copy">
                  <div className="tl-d-num">
                    0{i + 1} — {s.category === 'hair' ? 'HAIR & SCALP' : 'SKIN & FACE'}
                  </div>
                  <h2>{s.name}</h2>
                  <p>{treatments[s.id]?.intro || s.description}</p>
                  <div className="tl-price-line">
                    {serviceMeta(s)}
                    {s.enabled && <small>· {s.minutes} minutes</small>}
                  </div>
                  <div className="tl-d-actions">
                    <a className="tl-link-row" href={`/treatments/${s.id}`}>
                      Read full guide <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    {s.enabled && (
                      <a
                        className="tl-btn-primary"
                        href="/booking"
                        onClick={preselectBooking(s.id, '1')}
                      >
                        Book session
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design E — Dark Emerald */
  if (layout === 'E') {
    const groups = (['hair', 'skin'] as const)
      .map((cat) => ({ cat, items: filtered.filter((s) => s.category === cat) }))
      .filter((g) => g.items.length > 0)
    return (
      <div className="tl-page" data-layout="E">
        <header className="tl-e-hero">
          <div className="tl-eyebrow">PharmaRegen · Emerald Edition</div>
          <h1>Quiet precision for hair &amp; skin.</h1>
          <p className="tl-lead">
            Explore our complete range against a deep emerald backdrop designed to highlight translucent conceptual studies.
          </p>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          groups.map(({ cat, items }) => (
            <section key={cat} className="tl-e-section">
              <div className="tl-e-section-head">
                <h2>{cat === 'hair' ? 'Hair & scalp' : 'Skin & face'}</h2>
                <span>{items.length} option{items.length === 1 ? '' : 's'}</span>
              </div>
              <div className="tl-e-grid">
                {items.map((s) => (
                  <a key={s.id} href={`/treatments/${s.id}`} className="tl-e-card">
                    {vis(s, 'tl-e-media', cat === 'hair')}
                    <div className="tl-e-body">
                      <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                        {s.enabled ? `${s.minutes} min` : 'Information only'}
                      </span>
                      <h3>{s.name}</h3>
                      <p>{s.description}</p>
                      <div className="tl-e-foot">
                        <span>{serviceMeta(s)}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design F — Organic Biomorphic */
  if (layout === 'F') {
    return (
      <div className="tl-page" data-layout="F">
        <header className="tl-f-hero">
          <div className="tl-eyebrow">Natural Form &amp; Science</div>
          <h1>Curated around your individuality.</h1>
          <p className="tl-lead">
            Soft biomorphic forms paired with straightforward descriptions and provisional single-session pricing.
          </p>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="tl-f-grid">
            {filtered.map((s, i) => (
              <a key={s.id} href={`/treatments/${s.id}`} className="tl-f-card">
                {vis(s, 'tl-f-media', i < 2)}
                <div className="tl-f-body">
                  <h2>{s.name}</h2>
                  <p>{s.description}</p>
                  <div className="tl-f-chips">
                    <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                      {serviceMeta(s)}
                    </span>
                    <span className="tl-tag">{s.category === 'hair' ? 'Hair & scalp' : 'Skin & face'}</span>
                    <span className="tl-link-row" style={{ marginLeft: 'auto' }}>
                      Explore <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design G — Immersive Treatment Gallery */
  if (layout === 'G') {
    return (
      <div className="tl-page" data-layout="G">
        <header className="tl-g-hero">
          <div className="tl-eyebrow">Visual Exhibition</div>
          <h1>Treatment gallery</h1>
          <p className="tl-lead">
            Select any study from the strip below to inspect its clinical overview and provisional pricing on the main stage.
          </p>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length || !activeSpotlight ? (
          <EmptyState onReset={reset} />
        ) : (
          <>
            <article className="tl-g-stage" aria-live="polite">
              {vis(activeSpotlight, 'tl-g-stage-media', true)}
              <div className="tl-g-stage-copy">
                <span className={`tl-tag${activeSpotlight.enabled ? '' : ' tl-tag--info'}`} style={{ alignSelf: 'flex-start' }}>
                  {TREATMENT_DIRECTION[asTid(activeSpotlight.id)].code} · {activeSpotlight.enabled ? 'Available' : 'Information only'}
                </span>
                <h2>{activeSpotlight.name}</h2>
                <p>{treatments[activeSpotlight.id]?.intro || activeSpotlight.description}</p>
                <div className="tl-price-line">
                  {serviceMeta(activeSpotlight)}
                  {activeSpotlight.prices[3] && <small>· 3 sessions {money(activeSpotlight.prices[3])}</small>}
                  {activeSpotlight.prices[6] && <small>· 6 sessions {money(activeSpotlight.prices[6])}</small>}
                </div>
                <div className="tl-cta-actions" style={{ marginTop: 6 }}>
                  <a className="tl-btn-ghost" href={`/treatments/${activeSpotlight.id}`}>
                    Read full guide <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  {activeSpotlight.enabled && (
                    <a
                      className="tl-btn-primary"
                      href="/booking"
                      onClick={preselectBooking(activeSpotlight.id, '1')}
                    >
                      Book session <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
            <div className="tl-g-strip" role="group" aria-label="Select treatment">
              {filtered.map((s) => {
                const tid = asTid(s.id)
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="tl-g-thumb"
                    aria-pressed={activeSpotlight.id === s.id}
                    onClick={() => setSpotlightId(s.id)}
                  >
                    <img
                      src={`/explorations/treatments/${images[tid]}/${tid}.webp`}
                      alt=""
                      width={240}
                      height={180}
                    />
                    <span>{s.name}</span>
                  </button>
                )
              })}
            </div>
          </>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design H — Modern Scientific Laboratory */
  if (layout === 'H') {
    const labItems = labOnlyBookable ? filtered.filter((s) => s.enabled) : filtered
    return (
      <div className="tl-page" data-layout="H">
        <header className="tl-h-hero">
          <div>
            <div className="tl-eyebrow">Clinical Dossier · Index 01–07</div>
            <h1>Treatment catalogue</h1>
            <p className="tl-lead">
              Structured overview of durations, provisional session packages and current booking status.
            </p>
          </div>
          <button
            type="button"
            className="tl-btn-ghost"
            aria-pressed={labOnlyBookable}
            onClick={() => setLabOnlyBookable(!labOnlyBookable)}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            {labOnlyBookable ? 'Showing bookable only' : 'Show bookable only'}
          </button>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={labItems.length}
        />
        {!labItems.length ? (
          <EmptyState
            onReset={() => {
              reset()
              setLabOnlyBookable(false)
            }}
          />
        ) : (
          <div className="tl-h-table">
            <div className="tl-h-head" aria-hidden="true">
              <span>Ref</span>
              <span>Study</span>
              <span>Treatment</span>
              <span>Time</span>
              <span>Single</span>
              <span>3 visits</span>
              <span>6 visits</span>
              <span>Action</span>
            </div>
            {labItems.map((s) => (
              <div key={s.id} className="tl-h-row">
                <span className="tl-h-code">{TREATMENT_DIRECTION[asTid(s.id)].code}</span>
                {vis(s, 'tl-h-thumb')}
                <div className="tl-h-info">
                  <h2>{s.name}</h2>
                  <p>{s.description}</p>
                </div>
                <span className="tl-h-num tl-h-col-pkg">{s.minutes} min</span>
                <span className="tl-h-num">{money(s.prices[1])}</span>
                <span className="tl-h-num tl-h-col-pkg">{s.prices[3] ? money(s.prices[3]) : '—'}</span>
                <span className="tl-h-num tl-h-col-pkg">{s.prices[6] ? money(s.prices[6]) : '—'}</span>
                <a className="tl-link-row" href={`/treatments/${s.id}`}>
                  {s.enabled ? 'Guide & book' : 'Info only'} <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design I — Atmospheric Minimalism */
  if (layout === 'I') {
    return (
      <div className="tl-page" data-layout="I">
        <header className="tl-i-hero">
          <div className="tl-eyebrow">Treatments</div>
          <h1>Calm, informed choices.</h1>
          <p className="tl-lead">
            Take your time exploring each option, with clear explanations before you decide to book.
          </p>
        </header>
        <FilterBar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          total={services.length}
          shown={filtered.length}
        />
        {!filtered.length ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="tl-i-list">
            {filtered.map((s, i) => (
              <article key={s.id} className="tl-i-item">
                {vis(s, 'tl-i-media', i === 0)}
                <div className="tl-i-copy">
                  <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                    {s.enabled ? (s.category === 'hair' ? 'Hair & scalp' : 'Skin & face') : 'Information only'}
                  </span>
                  <h2>{s.name}</h2>
                  <p>{s.description}</p>
                  <div className="tl-d-actions">
                    <span className="tl-price-line">{serviceMeta(s)}</span>
                    <a className="tl-link-row" href={`/treatments/${s.id}`}>
                      Explore guide <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <BookingStrip />
      </div>
    )
  }

  /* Design A — Clinical Biotech Minimalism (default) */
  return (
    <div className="tl-page" data-layout="A">
      <header className="tl-a-hero">
        <div className="tl-eyebrow">PharmaRegen · Treatments</div>
        <h1>Evidence-led hair, scalp &amp; skin care.</h1>
        <p className="tl-lead">
          Compare treatment guides, provisional prices and clinical notes before choosing whether to arrange a consultation.
        </p>
      </header>
      <FilterBar
        category={category}
        setCategory={setCategory}
        query={query}
        setQuery={setQuery}
        total={services.length}
        shown={filtered.length}
      />
      {!filtered.length ? (
        <EmptyState onReset={reset} />
      ) : (
        <div className="tl-a-grid">
          {filtered.map((s, i) => (
            <a key={s.id} href={`/treatments/${s.id}`} className="tl-a-card">
              {vis(s, 'tl-a-media', i < 2)}
              <div className="tl-a-body">
                <div className="tl-a-meta">
                  <span className={`tl-tag${s.enabled ? '' : ' tl-tag--info'}`}>
                    {s.enabled ? (s.category === 'hair' ? 'Hair & scalp' : 'Skin & face') : 'Information only'}
                  </span>
                  <span className="tl-price-line">{s.minutes} min</span>
                </div>
                <h2>{s.name}</h2>
                <p>{s.description}</p>
                <div className="tl-a-foot">
                  <span className="tl-price-line">{serviceMeta(s)}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
      <BookingStrip />
    </div>
  )
}
