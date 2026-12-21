import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Copy,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Tablet,
  X
} from 'lucide-react'
import type { Data } from '../catalog'
import { Header } from '../Header'
import { Footer } from '../Public'
import { Atmosphere } from './Atmosphere'
import { TreatmentsPageLayout } from './Layouts'
import { TreatmentVisual } from './TreatmentVisual'
import {
  DESIGNS,
  DESIGN_IDS,
  TREATMENT_DIRECTION,
  TREATMENT_IDS,
  assetSource,
  decodeConfig,
  encodeConfig,
  imageUrl,
  loadSavedConfig,
  presetFor,
  saveConfig,
  type CompositionConfig,
  type DesignId,
  type TreatmentId
} from './config'
import './studio.css'

type Mode = 'preview' | 'gallery' | 'mix'
type Viewport = 'full' | 'desktop' | 'tablet' | 'mobile'

const VIEWPORT_WIDTH: Record<Viewport, string> = {
  full: '100%',
  desktop: '1440px',
  tablet: '820px',
  mobile: '375px'
}

export default function TreatmentsLabStudio({ data }: { data: Data }) {
  const params = new URLSearchParams(location.search)
  const isEmbed = params.get('embed') === '1'

  if (isEmbed) {
    const embedCfg = decodeConfig(location.search, 'J')
    const theme = DESIGNS[embedCfg.background].theme
    return (
      <div className="website tlab-stage" id="top" data-theme={theme}>
        <Atmosphere bg={embedCfg.background} animationsEnabled={embedCfg.animationsEnabled} />
        <Header v={1} path="/treatments" />
        <main id="main">
          <TreatmentsPageLayout services={data.services} config={embedCfg} />
        </main>
        <Footer v={1} settings={data.settings} />
      </div>
    )
  }

  const [config, setConfig] = useState<CompositionConfig>(() => {
    if (location.search.includes('layout=')) return decodeConfig(location.search, 'J')
    return loadSavedConfig()
  })
  const [mode, setMode] = useState<Mode>('preview')
  const [viewport, setViewport] = useState<Viewport>('full')
  const [galleryTreatment, setGalleryTreatment] = useState<TreatmentId | 'all'>('all')
  const [gallerySource, setGallerySource] = useState<'all' | 'ai' | 'procedural'>('all')
  const [lightbox, setLightbox] = useState<{ design: DesignId; treatment: TreatmentId } | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    saveConfig(config)
  }, [config])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = DESIGN_IDS.indexOf(lightbox.design)
        const next = (idx + (e.key === 'ArrowRight' ? 1 : DESIGN_IDS.length - 1)) % DESIGN_IDS.length
        setLightbox({ design: DESIGN_IDS[next], treatment: lightbox.treatment })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const applyPreset = (id: DesignId) => setConfig(presetFor(id, config.animationsEnabled))
  const setImageFor = (t: TreatmentId, d: DesignId) =>
    setConfig((prev) => ({ ...prev, images: { ...prev.images, [t]: d } }))

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* Clipboard unavailable */
    }
  }

  const embedUrl = `/studio/treatments?embed=1&${encodeConfig(config)}`
  const activeMeta = DESIGNS[config.layout]

  const shownTreatments = galleryTreatment === 'all' ? TREATMENT_IDS : [galleryTreatment]

  return (
    <div className="tls-app">
      <header className="tls-topbar" aria-label="Treatments design studio controls">
        <div className="tls-row">
          <a href="/treatments" className="tls-brand">
            <ArrowLeft size={16} aria-hidden="true" />
            Treatments Exploration Studio
            <small>Dev preview · /treatments unchanged</small>
          </a>

          <div className="tls-seg" role="group" aria-label="Studio mode">
            {([
              ['preview', 'Page Preview'],
              ['gallery', 'Imagery Gallery (70)'],
              ['mix', 'Mix & Assemble']
            ] as [Mode, string][]).map(([m, label]) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                {label}
              </button>
            ))}
          </div>

          <div className="tls-actions">
            {mode !== 'gallery' && (
              <div className="tls-seg" role="group" aria-label="Preview viewport">
                <button type="button" aria-pressed={viewport === 'full'} onClick={() => setViewport('full')}>
                  Full
                </button>
                <button type="button" aria-label="Desktop 1440px" aria-pressed={viewport === 'desktop'} onClick={() => setViewport('desktop')}>
                  <Monitor size={14} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Tablet 820px" aria-pressed={viewport === 'tablet'} onClick={() => setViewport('tablet')}>
                  <Tablet size={14} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Mobile 375px" aria-pressed={viewport === 'mobile'} onClick={() => setViewport('mobile')}>
                  <Smartphone size={14} aria-hidden="true" />
                </button>
              </div>
            )}
            <button
              type="button"
              className={`tls-btn${config.animationsEnabled ? ' tls-btn--primary' : ''}`}
              aria-pressed={config.animationsEnabled}
              onClick={() => setConfig((c) => ({ ...c, animationsEnabled: !c.animationsEnabled }))}
            >
              {config.animationsEnabled ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {config.animationsEnabled ? 'Motion On' : 'Motion Off'}
            </button>
          </div>
        </div>

        <nav className="tls-presets" aria-label="Design presets A through J">
          {DESIGN_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="tls-preset-btn"
              aria-pressed={config.layout === id && config.background === id && config.animation === id}
              onClick={() => applyPreset(id)}
            >
              <strong>{id}</strong> {DESIGNS[id].shortName}
            </button>
          ))}
        </nav>
      </header>

      {mode === 'preview' && (
        <>
          <div className="tls-meta-bar">
            <div>
              <strong>Design {activeMeta.id} — {activeMeta.name}</strong>
              {activeMeta.tagline}
            </div>
            <div className="tls-actions">
              <a className="tls-btn" href={embedUrl} target="_blank" rel="noreferrer">
                Open standalone tab ↗
              </a>
            </div>
          </div>
          <div className="tls-preview-shell" data-vp={viewport === 'full' ? 'full' : 'framed'}>
            <div className="tls-frame-wrap" style={{ width: VIEWPORT_WIDTH[viewport] }}>
              <iframe
                key={embedUrl}
                className="tls-iframe"
                title={`Design ${config.layout} preview`}
                src={embedUrl}
              />
            </div>
          </div>
        </>
      )}

      {mode === 'gallery' && (
        <main className="tls-gallery">
          <div className="tls-gallery-head">
            <div>
              <h1>Treatment Imagery Comparison (70 Assets)</h1>
              <p>
                Compare every treatment across Designs A–J side by side. Includes 14 bespoke Nano Banana 3D renders
                (Designs A–E) and 56 unique procedural optical studies while the image-generation quota resets.
                Click any tile to inspect full size or assign it to your custom mix.
              </p>
            </div>
            <div className="tls-seg" role="group" aria-label="Filter by source">
              {([
                ['all', 'All (70)'],
                ['ai', 'AI 3D Renders (14)'],
                ['procedural', 'Procedural (56)']
              ] as const).map(([val, label]) => (
                <button key={val} type="button" aria-pressed={gallerySource === val} onClick={() => setGallerySource(val)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="tls-presets" style={{ marginBottom: 24 }} role="group" aria-label="Filter by treatment">
            <button
              type="button"
              className="tls-preset-btn"
              aria-pressed={galleryTreatment === 'all'}
              onClick={() => setGalleryTreatment('all')}
            >
              All 7 Treatments
            </button>
            {TREATMENT_IDS.map((t) => (
              <button
                key={t}
                type="button"
                className="tls-preset-btn"
                aria-pressed={galleryTreatment === t}
                onClick={() => setGalleryTreatment(t)}
              >
                {TREATMENT_DIRECTION[t].label}
              </button>
            ))}
          </div>

          {shownTreatments.map((t) => {
            const items = DESIGN_IDS.filter(
              (d) => gallerySource === 'all' || assetSource(d, t) === gallerySource
            )
            if (!items.length) return null
            return (
              <section key={t} className="tls-group">
                <div className="tls-group-head">
                  <h2>{TREATMENT_DIRECTION[t].code} · {TREATMENT_DIRECTION[t].label}</h2>
                  <p>{TREATMENT_DIRECTION[t].direction}</p>
                </div>
                <div className="tls-img-grid">
                  {items.map((d) => {
                    const src = assetSource(d, t)
                    const selected = config.images[t] === d
                    return (
                      <article key={`${d}-${t}`} className="tls-img-card" data-selected={selected ? 'true' : 'false'}>
                        <button
                          type="button"
                          className="tls-img-trigger"
                          aria-label={`Inspect ${TREATMENT_DIRECTION[t].label} from Design ${d}`}
                          onClick={() => setLightbox({ design: d, treatment: t })}
                        >
                          <TreatmentVisual
                            design={d}
                            treatment={t}
                            animation={d}
                            animationsEnabled={config.animationsEnabled}
                          />
                        </button>
                        <div className="tls-img-foot">
                          <div className="tls-img-title">
                            <strong>Design {d} · {DESIGNS[d].shortName}</strong>
                            <span className={`tls-src-pill tls-src-pill--${src === 'ai' ? 'ai' : 'proc'}`}>
                              {src === 'ai' ? 'AI 3D' : 'Procedural'}
                            </span>
                          </div>
                          <button
                            type="button"
                            className={`tls-btn${selected ? ' tls-btn--primary' : ''}`}
                            onClick={() => setImageFor(t, d)}
                          >
                            {selected ? 'Selected in Mix' : 'Use in My Mix'}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </main>
      )}

      {mode === 'mix' && (
        <main className="tls-mix">
          <aside className="tls-mix-panel" aria-label="Mix and assemble controls">
            <h2>Mix &amp; Assemble</h2>
            <label className="tls-mix-field">
              Page Layout
              <select
                value={config.layout}
                onChange={(e) => setConfig((c) => ({ ...c, layout: e.target.value as DesignId }))}
              >
                {DESIGN_IDS.map((id) => (
                  <option key={id} value={id}>Design {id} — {DESIGNS[id].name}</option>
                ))}
              </select>
            </label>
            <label className="tls-mix-field">
              Background Atmosphere
              <select
                value={config.background}
                onChange={(e) => setConfig((c) => ({ ...c, background: e.target.value as DesignId }))}
              >
                {DESIGN_IDS.map((id) => (
                  <option key={id} value={id}>Design {id} — {DESIGNS[id].shortName}</option>
                ))}
              </select>
            </label>
            <label className="tls-mix-field">
              Animation Profile
              <select
                value={config.animation}
                onChange={(e) => setConfig((c) => ({ ...c, animation: e.target.value as DesignId }))}
              >
                {DESIGN_IDS.map((id) => (
                  <option key={id} value={id}>Design {id} — {DESIGNS[id].shortName}</option>
                ))}
              </select>
            </label>

            <div style={{ borderTop: '1px solid rgba(28,69,64,0.14)', paddingTop: 14, display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: 13, color: '#1c4540' }}>Per-Treatment Imagery</strong>
              {TREATMENT_IDS.map((t) => (
                <div key={t} className="tls-mix-img-row">
                  <img src={imageUrl(config.images[t], t)} alt="" width={52} height={39} />
                  <label className="tls-mix-field">
                    {TREATMENT_DIRECTION[t].label}
                    <select
                      value={config.images[t]}
                      onChange={(e) => setImageFor(t, e.target.value as DesignId)}
                    >
                      {DESIGN_IDS.map((id) => (
                        <option key={id} value={id}>
                          Design {id} ({DESIGNS[id].shortName} · {assetSource(id, t) === 'ai' ? 'AI 3D' : 'Procedural'})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
            </div>

            <div className="tls-actions" style={{ marginTop: 4 }}>
              <button type="button" className="tls-btn tls-btn--primary" onClick={copyJson}>
                <Copy size={14} aria-hidden="true" />
                {copied ? 'Copied JSON!' : 'Copy Mix JSON'}
              </button>
              <button type="button" className="tls-btn" onClick={() => setConfig(presetFor(config.layout))}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            </div>
          </aside>

          <div className="tls-mix-preview" style={{ width: VIEWPORT_WIDTH[viewport], maxWidth: '100%' }}>
            <iframe
              key={embedUrl}
              className="tls-iframe"
              title="Custom assembled Treatments page preview"
              src={embedUrl}
            />
          </div>
        </main>
      )}

      {lightbox && (
        <div
          className="tls-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${TREATMENT_DIRECTION[lightbox.treatment].label} — Design ${lightbox.design}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null)
          }}
        >
          <div className="tls-lightbox-card">
            <div className="tls-lightbox-head">
              <div>
                <strong style={{ fontSize: 18, color: '#1c4540' }}>
                  Design {lightbox.design} ({DESIGNS[lightbox.design].name}) · {TREATMENT_DIRECTION[lightbox.treatment].label}
                </strong>
                <div style={{ fontSize: 13, color: '#455654', marginTop: 3 }}>
                  {DESIGNS[lightbox.design].artDirection}
                </div>
              </div>
              <button type="button" className="tls-btn" onClick={() => setLightbox(null)} aria-label="Close inspector">
                <X size={16} aria-hidden="true" /> Close
              </button>
            </div>

            <TreatmentVisual
              design={lightbox.design}
              treatment={lightbox.treatment}
              animation={lightbox.design}
              animationsEnabled={config.animationsEnabled}
              className="tls-lightbox-media"
              eager
            />

            <div className="tls-lightbox-foot">
              <div className="tls-actions">
                <button
                  type="button"
                  className="tls-btn"
                  onClick={() => {
                    const idx = DESIGN_IDS.indexOf(lightbox.design)
                    setLightbox({
                      design: DESIGN_IDS[(idx + DESIGN_IDS.length - 1) % DESIGN_IDS.length],
                      treatment: lightbox.treatment
                    })
                  }}
                >
                  <ChevronLeft size={15} aria-hidden="true" /> Previous Design
                </button>
                <button
                  type="button"
                  className="tls-btn"
                  onClick={() => {
                    const idx = DESIGN_IDS.indexOf(lightbox.design)
                    setLightbox({
                      design: DESIGN_IDS[(idx + 1) % DESIGN_IDS.length],
                      treatment: lightbox.treatment
                    })
                  }}
                >
                  Next Design <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="tls-btn tls-btn--primary"
                onClick={() => {
                  setImageFor(lightbox.treatment, lightbox.design)
                  setLightbox(null)
                }}
              >
                Use Design {lightbox.design} for {TREATMENT_DIRECTION[lightbox.treatment].code}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
