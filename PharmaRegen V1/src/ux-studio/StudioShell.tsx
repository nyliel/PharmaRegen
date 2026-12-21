import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Copy, Download, Maximize2, Minimize2, Monitor, Pause, Play, Smartphone, Tablet, X } from 'lucide-react'
import { Footer } from '../Public'
import { Header } from '../Header'
import { Bloom } from '../Bloom'
import type { Data } from '../catalog'
import { DESIGN_IDS, DESIGNS, TREATMENT_IDS, imageUrl as assetUrl, type DesignId, type TreatmentId } from '../treatments-lab/config'
import {
  ABOUT_CONCEPTS,
  BACKGROUNDS,
  configToQuery,
  GLASS_MATERIALS,
  HOMEPAGE_CONCEPTS,
  loadStudioConfig,
  PRICING_CONCEPTS,
  RECOMMENDED_CONFIG,
  saveStudioConfig,
  SCIENCE_CONCEPTS,
  TREATMENTS_CONCEPTS,
  type AboutConceptId,
  type BackgroundId,
  type GlassMaterialId,
  type HomepageConceptId,
  type PreviewRoute,
  type PricingConceptId,
  type ScienceConceptId,
  type StudioConfig,
  type TreatmentsConceptId,
} from './config'
import { NavbarV2 } from './NavbarV2'
import { TreatmentsV2 } from './TreatmentsV2'
import { ScienceV2 } from './ScienceV2'
import { PricingV2 } from './PricingV2'
import { AboutV2 } from './AboutV2'
import { HomepageV2 } from './HomepageV2'
import { DetailV2 } from './DetailV2'
import { AboutZ } from './about-z/AboutZ'
import {
  ABOUT_Z_CONCEPTS,
  COPY_OPENINGS,
  PORTRAIT_FRAMES,
  REFERENCE_BOARD,
  SIGNATURE_STYLES,
  type AboutZId,
  type CopyOpeningId,
  type PortraitFrameId,
  type SignatureStyleId,
} from './about-z/about-z-data'
import { COPY_COMPARISONS } from './copy'
import './design-system.css'
import './studio-shell.css'

const Phase1Archive = lazy(() => import('../treatments-lab/Studio'))

type StudioTab =
  | 'website'
  | 'founder'
  | 'references'
  | 'homepage'
  | 'treatments'
  | 'science'
  | 'pricing'
  | 'about'
  | 'archive'
  | 'gallery'
  | 'system'
  | 'navfooter'
  | 'copy'
  | 'assemble'

const TABS: [StudioTab, string][] = [
  ['founder', 'Founder About (Z1–Z8)'],
  ['references', 'Reference Board (17)'],
  ['website', 'Complete Website'],
  ['homepage', 'Homepage'],
  ['treatments', 'Treatments'],
  ['science', 'Our Science'],
  ['pricing', 'Pricing'],
  ['gallery', 'Imagery (70)'],
  ['system', 'Design System'],
  ['navfooter', 'Nav & Footer'],
  ['copy', 'Copywriting'],
  ['assemble', 'Mix & Export'],
  ['archive', 'Phase 1 Archive'],
]

export default function StudioShell({ data }: { data: Data }) {
  const [cfg, setCfg] = useState<StudioConfig>(() => loadStudioConfig())
  const [tab, setTab] = useState<StudioTab>('founder')
  const [aboutZ, setAboutZ] = useState<AboutZId>('Z8')
  const [zOpening, setZOpening] = useState<CopyOpeningId>('warm')
  const [zFrame, setZFrame] = useState<PortraitFrameId>('mist')
  const [zSig, setZSig] = useState<SignatureStyleId>('reveal')
  const [route, setRoute] = useState<PreviewRoute>('/')
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [fullscreen, setFullscreen] = useState(false)
  const [galleryFilter, setGalleryFilter] = useState<TreatmentId>('prp')
  const [lightbox, setLightbox] = useState<{ t: TreatmentId; d: DesignId } | null>(null)
  const [shortFooterTest, setShortFooterTest] = useState(false)
  const [copied, setCopied] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    saveStudioConfig(cfg)
    const nextUrl = `${window.location.pathname}?${configToQuery(cfg)}`
    window.history.replaceState(null, '', nextUrl)
  }, [cfg])

  const update = <K extends keyof StudioConfig>(key: K, value: StudioConfig[K]) => {
    setCfg((prev) => ({ ...prev, [key]: value }))
  }

  const navigatePreview = (href: string) => {
    if (href === '/' || href === '/treatments' || href === '/science' || href === '/pricing' || href === '/about' || href === '/booking' || href.startsWith('/treatments/')) {
      setRoute(href as PreviewRoute)
      if (tab !== 'website') setTab('website')
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    if (href === '/hair' || href === '/skin' || href === '/compare') {
      setRoute('/treatments')
      setTab('website')
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const activeRoute: PreviewRoute =
    tab === 'founder'
      ? '/about'
      : tab === 'homepage'
      ? '/'
      : tab === 'treatments'
      ? '/treatments'
      : tab === 'science'
      ? '/science'
      : tab === 'pricing'
      ? '/pricing'
      : tab === 'about'
      ? '/about'
      : route

  const renderPreviewBody = () => {
    if (activeRoute === '/') {
      if (cfg.homepage === 'original') {
        return <Bloom data={data}><p style={{ fontSize: 14, color: 'var(--pr2-muted)' }}>Original FAQ fallback shown here.</p></Bloom>
      }
      return (
        <HomepageV2
          concept={cfg.homepage}
          data={data}
          images={cfg.images}
          motion={cfg.motion}
          copyMode={cfg.copyMode}
          onNavigate={navigatePreview}
        />
      )
    }
    if (activeRoute === '/treatments') {
      if (cfg.treatments === 'original') {
        return (
          <div className="pr2-page pr2-wrap">
            <div className="pr2-intro">
              <h1>All treatments</h1>
              <p>Original production Treatments fallback (visit <a href="/treatments">/treatments</a> directly for the full live route).</p>
            </div>
            <div className="uxs-grid-2">
              {data.services.map((s) => (
                <div key={s.id} className="uxs-card">
                  <strong style={{ fontSize: 17 }}>{s.name}</strong>
                  <p style={{ marginTop: 6 }}>{s.description}</p>
                  <button type="button" className="pr2-btn-quiet" onClick={() => navigatePreview(`/treatments/${s.id}`)}>Open guide</button>
                </div>
              ))}
            </div>
          </div>
        )
      }
      return (
        <TreatmentsV2
          concept={cfg.treatments}
          services={data.services}
          images={cfg.images}
          motion={cfg.motion}
          copyMode={cfg.copyMode}
          onNavigate={navigatePreview}
        />
      )
    }
    if (activeRoute.startsWith('/treatments/')) {
      const id = activeRoute.replace('/treatments/', '') as TreatmentId
      const svc = data.services.find((s) => s.id === id)
      if (!svc) return <p className="pr2-page pr2-wrap">Treatment not found.</p>
      return <DetailV2 service={svc} imageDesign={cfg.images[id] || 'C'} motion={cfg.motion} onNavigate={navigatePreview} />
    }
    if (activeRoute === '/science') {
      if (cfg.science === 'original') {
        return (
          <div className="pr2-page pr2-wrap">
            <div className="pr2-intro"><h1>The science behind our treatments</h1><p>Original Science fallback (see <a href="/science">/science</a>).</p></div>
          </div>
        )
      }
      return <ScienceV2 concept={cfg.science} services={data.services} copyMode={cfg.copyMode} onNavigate={navigatePreview} />
    }
    if (activeRoute === '/pricing') {
      if (cfg.pricing === 'original') {
        return (
          <div className="pr2-page pr2-wrap">
            <div className="pr2-intro"><h1>Treatment prices and packages</h1><p>Original Pricing fallback (see <a href="/pricing">/pricing</a>).</p></div>
          </div>
        )
      }
      return <PricingV2 concept={cfg.pricing} services={data.services} copyMode={cfg.copyMode} onNavigate={navigatePreview} />
    }
    if (activeRoute === '/about') {
      if (aboutZ !== 'original') {
        return (
          <AboutZ
            concept={aboutZ}
            opening={zOpening}
            frame={zFrame}
            signature={zSig}
            motion={cfg.motion}
            onNavigate={navigatePreview}
          />
        )
      }
      if (cfg.about === 'original') {
        return (
          <div className="pr2-page pr2-wrap">
            <div className="pr2-intro"><h1>About PharmaRegen</h1><p>Current public About page kept unchanged until a new concept is approved.</p></div>
          </div>
        )
      }
      return <AboutV2 concept={cfg.about} onNavigate={navigatePreview} />
    }
    return (
      <div className="pr2-page pr2-wrap">
        <div className="pr2-glass-lit" style={{ padding: 32 }}>
          <h1 style={{ marginTop: 0 }}>Consultation booking</h1>
          <p style={{ color: 'var(--pr2-muted)', lineHeight: 1.6 }}>
            The interactive booking flow stays preserved untouched at <a href="/booking">/booking</a>. Click below to open it or return to any preview page.
          </p>
          <div className="tr2-actions">
            <a className="pr2-btn" href="/booking">Open live booking preview</a>
            <button type="button" className="pr2-btn-quiet" onClick={() => navigatePreview('/treatments')}>Back to Treatments</button>
          </div>
        </div>
      </div>
    )
  }

  const wrapPreview = (children: React.ReactNode) => (
    <div
      ref={previewRef}
      className="pr2-scope pr2-bg"
      data-bg={cfg.background}
      data-glass={cfg.glassMaterial}
      data-motion={cfg.motion ? 'on' : 'off'}
    >
      {cfg.navMode === 'optimised' ? (
        <NavbarV2 scoped path={activeRoute} onNavigate={navigatePreview} motion={cfg.motion} />
      ) : (
        <div style={{ position: 'relative' }}>
          <Header v={1} path={activeRoute} />
        </div>
      )}
      <main>{children}</main>
      <div className={cfg.footerMode === 'seamless-wave' ? 'pr2-footer-wrap-seamless' : ''}>
        <Footer v={1} settings={data.settings} />
      </div>
      {/* Inject seamless class onto footer directly via CSS wrapper */}
      <style>{cfg.footerMode === 'seamless-wave' ? `.pr2-footer-wrap-seamless > .base.barrier{position:relative;z-index:1;margin-top:0;padding-top:32px;border:0;background:linear-gradient(180deg,#cde0df 0%,#a8c8c9 18%,#77a1a5 34%,#3a5964 52%,#1c4540 70%,#13312d 100%);overflow:hidden}.pr2-footer-wrap-seamless > .base.barrier::before{content:none}.pr2-footer-wrap-seamless > .base.barrier .membrane{margin-top:0;margin-bottom:24px;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.25) 26%,rgba(0,0,0,0.78) 60%,#000 88%);mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.25) 26%,rgba(0,0,0,0.78) 60%,#000 88%)}` : ''}</style>
    </div>
  )

  const exportJson = JSON.stringify(cfg, null, 2)
  const copyConfig = () => {
    navigator.clipboard?.writeText(exportJson).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }
  const downloadConfig = () => {
    const blob = new Blob([exportJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'pharmaregen-phase2-config.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="uxs-root">
      {/* Sticky Studio Topbar */}
      <div className="uxs-topbar">
        <div className="uxs-brand">
          <strong>PharmaRegen UX Studio</strong>
          <span>Phase 2 · dev preview</span>
        </div>
        <div className="uxs-tabs" role="tablist" aria-label="Studio workspace sections">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Contextual Subbar */}
      <div className="uxs-subbar">
        <div className="uxs-group">
          {tab === 'founder' && (
            <>
              {ABOUT_Z_CONCEPTS.map((c) => (
                <button key={c.id} type="button" aria-pressed={aboutZ === c.id} onClick={() => setAboutZ(c.id)}>
                  {c.short}
                </button>
              ))}
              <select aria-label="Copy opening" value={zOpening} onChange={(e) => setZOpening(e.target.value as CopyOpeningId)} style={{ minHeight: 30, borderRadius: 999, padding: '0 10px', border: '1px solid #1c454033' }}>
                {Object.entries(COPY_OPENINGS).map(([k, v]) => <option key={k} value={k}>Copy: {v.label}</option>)}
              </select>
              <select aria-label="Portrait frame" value={zFrame} onChange={(e) => setZFrame(e.target.value as PortraitFrameId)} style={{ minHeight: 30, borderRadius: 999, padding: '0 10px', border: '1px solid #1c454033' }}>
                {PORTRAIT_FRAMES.map((f) => <option key={f.id} value={f.id}>Frame: {f.label}</option>)}
              </select>
              <select aria-label="Signature style" value={zSig} onChange={(e) => setZSig(e.target.value as SignatureStyleId)} style={{ minHeight: 30, borderRadius: 999, padding: '0 10px', border: '1px solid #1c454033' }}>
                {SIGNATURE_STYLES.map((s) => <option key={s.id} value={s.id}>Sig: {s.label}</option>)}
              </select>
            </>
          )}
          {tab === 'homepage' &&
            HOMEPAGE_CONCEPTS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cfg.homepage === c.id} onClick={() => update('homepage', c.id)}>
                {c.shortName}
              </button>
            ))}
          {tab === 'treatments' &&
            TREATMENTS_CONCEPTS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cfg.treatments === c.id} onClick={() => update('treatments', c.id)}>
                {c.shortName}
              </button>
            ))}
          {tab === 'science' &&
            SCIENCE_CONCEPTS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cfg.science === c.id} onClick={() => update('science', c.id)}>
                {c.shortName}
              </button>
            ))}
          {tab === 'pricing' &&
            PRICING_CONCEPTS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cfg.pricing === c.id} onClick={() => update('pricing', c.id)}>
                {c.shortName}
              </button>
            ))}
          {tab === 'about' &&
            ABOUT_CONCEPTS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cfg.about === c.id} onClick={() => update('about', c.id)}>
                {c.shortName}
              </button>
            ))}
          {tab === 'website' && (
            <>
              <span style={{ fontSize: 12.5, color: '#455856' }}>Route:</span>
              {(['/', '/treatments', '/science', '/pricing', '/about'] as PreviewRoute[]).map((r) => (
                <button key={r} type="button" aria-pressed={route === r} onClick={() => navigatePreview(r)}>
                  {r === '/' ? 'Home' : r.slice(1)}
                </button>
              ))}
            </>
          )}
        </div>

        <div className="uxs-group">
          <button type="button" aria-pressed={cfg.copyMode === 'humanised'} onClick={() => update('copyMode', cfg.copyMode === 'humanised' ? 'original' : 'humanised')}>
            Copy: {cfg.copyMode === 'humanised' ? 'Humanised' : 'Original'}
          </button>
          <button type="button" aria-pressed={cfg.motion} onClick={() => update('motion', !cfg.motion)}>
            {cfg.motion ? <Pause size={13} /> : <Play size={13} />}
            Motion {cfg.motion ? 'On' : 'Off'}
          </button>
          <button type="button" aria-pressed={viewport === 'desktop'} onClick={() => setViewport('desktop')} aria-label="Desktop preview">
            <Monitor size={13} />
          </button>
          <button type="button" aria-pressed={viewport === 'tablet'} onClick={() => setViewport('tablet')} aria-label="Tablet preview">
            <Tablet size={13} />
          </button>
          <button type="button" aria-pressed={viewport === 'mobile'} onClick={() => setViewport('mobile')} aria-label="Mobile preview">
            <Smartphone size={13} />
          </button>
          <button type="button" aria-pressed={fullscreen} onClick={() => setFullscreen((v) => !v)} aria-label="Toggle full-screen preview">
            {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
        </div>
      </div>

      {/* Main Stage */}
      {tab === 'references' ? (
        <div className="uxs-panel">
          <div className="uxs-card">
            <h2>Live founder & brand About page reference board (17 inspected sites)</h2>
            <p>Captured live via Playwright on 21 Dec 2026 (dev-only exploration branch; never shipped to main). Transferable principles only — zero copied layouts or wording.</p>
            <div className="uxs-gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
              {REFERENCE_BOARD.map((r) => (
                <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="uxs-gal-item" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                  <img src={r.img} alt={r.name} loading="lazy" />
                  <div>
                    <strong>{r.name}</strong> · <span style={{ color: '#455856' }}>{r.cat}</span>
                    <div style={{ marginTop: 4, fontSize: 12, color: '#3a5964' }}>{r.note}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : tab === 'archive' ? (
        <Suspense fallback={<p style={{ padding: 24 }}>Loading Phase 1 Archive…</p>}>
          <Phase1Archive data={data} />
        </Suspense>
      ) : tab === 'gallery' ? (
        <div className="uxs-panel">
          <div className="uxs-card">
            <h2>Existing 70-image library (preserved)</h2>
            <p>Select a treatment to compare its artwork across Phase 1 Designs A–J. Click any image to inspect full size or assign it to the active mix.</p>
            <div className="uxs-group" style={{ marginBottom: 16 }}>
              {TREATMENT_IDS.map((t) => (
                <button key={t} type="button" aria-pressed={galleryFilter === t} onClick={() => setGalleryFilter(t)}>
                  {t.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="uxs-gallery-grid">
              {DESIGN_IDS.map((d) => {
                const selected = cfg.images[galleryFilter] === d
                return (
                  <button
                    key={d}
                    type="button"
                    className="uxs-gal-item"
                    aria-pressed={selected}
                    onClick={() => setLightbox({ t: galleryFilter, d })}
                  >
                    <img src={assetUrl(d, galleryFilter)} alt={`${DESIGNS[d].name} — ${galleryFilter}`} loading="lazy" />
                    <div>
                      <strong>Design {d}</strong> · {DESIGNS[d].shortName}
                      {selected ? ' ✓ Active' : ''}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      ) : tab === 'system' ? (
        <div className="uxs-panel">
          <div className="uxs-card">
            <h2>Trace Lab palette tokens</h2>
            <p>Light, calm clinical Petrol/Daybreak system. Predominantly dark themes were excluded per Phase 2 feedback.</p>
            <div className="uxs-swatches">
              {[
                ['Petrol Primary', '#1C4540'],
                ['Slate Secondary', '#3A5964'],
                ['Aqua Accent', '#58A2A7'],
                ['Seafoam Wash', '#8AB9BB'],
                ['Daybreak Canvas', '#F5F3F0'],
                ['Ink Text', '#18211F'],
                ['Muted Text', '#455856'],
              ].map(([name, hex]) => (
                <div key={hex} className="uxs-swatch">
                  <i style={{ background: hex }} />
                  <div><strong>{name}</strong><br />{hex}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="pr2-scope pr2-bg" data-bg={cfg.background} data-glass={cfg.glassMaterial} style={{ borderRadius: 20, padding: 28 }}>
            <div className="uxs-grid-2">
              <div className="pr2-glass-lit" style={{ padding: 22 }}>
                <h3 style={{ marginTop: 0 }}>Tier 1 — Lit Surface (`.pr2-glass-lit`)</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--pr2-muted)' }}>Used on content cards, pricing panels and lists. Crisp specular rim with zero expensive continuous blur.</p>
              </div>
              <div className="pr2-glass-frosted" style={{ padding: 22 }}>
                <h3 style={{ marginTop: 0 }}>Tier 2 — Frosted Surface (`.pr2-glass-frosted`)</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--pr2-muted)' }}>Reserved for floating navbars, active docks and segmented filters (budget: ≤3 active frosted panels per screen).</p>
              </div>
            </div>
          </div>
        </div>
      ) : tab === 'navfooter' ? (
        <div className="uxs-panel">
          <div className="uxs-grid-2">
            <div className="uxs-card">
              <h2>Navbar animation mode</h2>
              <p>Toggle between Legacy (`width`/`height`/`top` + 75ms delay) and Optimised `NavbarV2` (compositor-only `transform`, `rAF` + hysteresis).</p>
              <div className="uxs-group">
                <button type="button" aria-pressed={cfg.navMode === 'optimised'} onClick={() => update('navMode', 'optimised')}>Optimised NavbarV2</button>
                <button type="button" aria-pressed={cfg.navMode === 'legacy'} onClick={() => update('navMode', 'legacy')}>Legacy Header</button>
              </div>
            </div>
            <div className="uxs-card">
              <h2>Footer transition mode</h2>
              <p>Toggle between the old opaque white seam and the reusable seamless wave transition. Stress-test short filtered height below.</p>
              <div className="uxs-group">
                <button type="button" aria-pressed={cfg.footerMode === 'seamless-wave'} onClick={() => update('footerMode', 'seamless-wave')}>Seamless Wave</button>
                <button type="button" aria-pressed={cfg.footerMode === 'legacy-seam'} onClick={() => update('footerMode', 'legacy-seam')}>Legacy White Seam</button>
                <button type="button" aria-pressed={shortFooterTest} onClick={() => setShortFooterTest((v) => !v)}>
                  Height: {shortFooterTest ? 'Short (filtered)' : 'Normal'}
                </button>
              </div>
            </div>
          </div>
          <div className="uxs-frame" data-viewport={viewport}>
            {wrapPreview(
              <div className="pr2-page pr2-wrap" style={{ minHeight: shortFooterTest ? '28vh' : '68vh' }}>
                <div className="pr2-intro">
                  <h1>Navbar & Footer seam test</h1>
                  <p>Scroll down to compare the {cfg.footerMode === 'seamless-wave' ? 'seamless transparent-to-petrol wave' : 'legacy opaque white seam'} transition.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : tab === 'copy' ? (
        <div className="uxs-panel">
          <div className="uxs-card">
            <h2>Copywriting comparisons (Hassan voice)</h2>
            <p>Plain British English with zero uppercase dashed eyebrows, zero AI clichés and honest clinical framing.</p>
            <table className="uxs-table">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Original</th>
                  <th>Humanised</th>
                  <th>Why it changed</th>
                </tr>
              </thead>
              <tbody>
                {COPY_COMPARISONS.map((row) => (
                  <tr key={row.area}>
                    <td><strong>{row.area}</strong></td>
                    <td>{row.original}</td>
                    <td>{row.humanised}</td>
                    <td>{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === 'assemble' ? (
        <div className="uxs-panel">
          <div className="uxs-card">
            <h2>Mix & Assemble full website configuration</h2>
            <p>Pick any combination across pages, background, glass material, navbar and footer — then launch Complete Website Preview or export the JSON config.</p>
            <div className="uxs-grid-2">
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Homepage</strong>
                <select value={cfg.homepage} onChange={(e) => update('homepage', e.target.value as HomepageConceptId)}>
                  {HOMEPAGE_CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Treatments</strong>
                <select value={cfg.treatments} onChange={(e) => update('treatments', e.target.value as TreatmentsConceptId)}>
                  {TREATMENTS_CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Our Science</strong>
                <select value={cfg.science} onChange={(e) => update('science', e.target.value as ScienceConceptId)}>
                  {SCIENCE_CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Pricing</strong>
                <select value={cfg.pricing} onChange={(e) => update('pricing', e.target.value as PricingConceptId)}>
                  {PRICING_CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>About (Zain Ghaffar)</strong>
                <select value={cfg.about} onChange={(e) => update('about', e.target.value as AboutConceptId)}>
                  {ABOUT_CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Atmosphere background</strong>
                <select value={cfg.background} onChange={(e) => update('background', e.target.value as BackgroundId)}>
                  {BACKGROUNDS.map((b) => <option key={b.id} value={b.id}>{b.label} — {b.note}</option>)}
                </select>
              </label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <strong>Glass material</strong>
                <select value={cfg.glassMaterial} onChange={(e) => update('glassMaterial', e.target.value as GlassMaterialId)}>
                  {GLASS_MATERIALS.map((g) => <option key={g.id} value={g.id}>{g.label} — {g.note}</option>)}
                </select>
              </label>
            </div>
            <div className="uxs-group" style={{ marginTop: 18 }}>
              <button type="button" onClick={() => setTab('website')} aria-pressed="true">Open Complete Website Preview</button>
              <button type="button" onClick={() => setCfg({ ...RECOMMENDED_CONFIG })}>Reset to Recommended</button>
              <button type="button" onClick={copyConfig}><Copy size={13} /> {copied ? 'Copied!' : 'Copy JSON'}</button>
              <button type="button" onClick={downloadConfig}><Download size={13} /> Export JSON</button>
            </div>
            <pre className="uxs-export-pre" style={{ marginTop: 16 }}>{exportJson}</pre>
          </div>
        </div>
      ) : (
        <div className={`uxs-stage${fullscreen ? ' is-fullscreen' : ''}`}>
          <div className="uxs-frame" data-viewport={viewport}>
            {wrapPreview(renderPreviewBody())}
          </div>
        </div>
      )}

      {/* Lightbox for full-size treatment imagery inspection */}
      {lightbox && (
        <div className="uxs-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
          <div className="uxs-lightbox-inner">
            <img src={assetUrl(lightbox.d, lightbox.t)} alt={`Design ${lightbox.d} — ${lightbox.t}`} />
            <div className="uxs-lightbox-foot">
              <div>
                <strong>Design {lightbox.d} ({DESIGNS[lightbox.d].name})</strong> · {lightbox.t.toUpperCase()}
              </div>
              <div className="uxs-group">
                <button
                  type="button"
                  aria-pressed={cfg.images[lightbox.t] === lightbox.d}
                  onClick={() => {
                    update('images', { ...cfg.images, [lightbox.t]: lightbox.d })
                    setLightbox(null)
                  }}
                >
                  Use this image for {lightbox.t.toUpperCase()}
                </button>
                <button type="button" onClick={() => setLightbox(null)} aria-label="Close image preview">
                  <X size={14} /> Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
