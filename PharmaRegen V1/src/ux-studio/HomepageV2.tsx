import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Pause, Play, Plus } from 'lucide-react'
import { Bloom } from '../Bloom'
import { ChampagneHorizon } from '../ChampagneHorizon'
import { TurningLeaf } from '../TurningLeaf'
import { ConcernArt, ScienceArt } from '../BloomArt'
import { money, type Data } from '../catalog'
import { treatments } from '../science/data'
import { TreatmentVisual } from '../treatments-lab/TreatmentVisual'
import type { DesignId, TreatmentId } from '../treatments-lab/config'
import { CONCERN_GROUPS, COPY_PACKS } from './copy'
import type { CopyMode, HomepageConceptId } from './config'
import './homepage-v2.css'

export type HomepageV2Props = {
  concept: Exclude<HomepageConceptId, 'original'>
  data: Data
  images: Record<TreatmentId, DesignId>
  motion: boolean
  copyMode: CopyMode
  onNavigate?: (href: string) => void
}

const STEPS = [
  ['Consultation', 'Tell us what you’ve noticed, what you’ve tried and what you’d like to change.'],
  ['Assessment', 'Review your health, medicines and the area of concern. You may need to check with your GP first.'],
  ['Your plan', 'Go through likely benefits, risks, costs and alternatives — including doing nothing.'],
  ['Treatment', 'If you go ahead, consent is checked separately and you receive written aftercare advice.'],
  ['Follow-up', 'Agree when to review changes and who to contact after your visit.'],
]

export function HomepageV2({ concept, data, images, motion, copyMode, onNavigate }: HomepageV2Props) {
  const copy = COPY_PACKS[copyMode]
  const [topic, setTopic] = useState(0)
  const [study, setStudy] = useState<'prp' | 'pn'>('prp')
  const [paused, setPaused] = useState(false)

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  // H1 keeps existing Bloom layout verbatim, harmonised via seamless footer & optimised navbar
  if (concept === 'H1') {
    return (
      <Bloom
        data={{
          ...data,
          settings: { ...data.settings, about: copy.homeWelcomeBody },
        }}
      >
        <div className="questions">
          <details>
            <summary>Where should I start?<Plus /></summary>
            <p>If your hair is thinning, speak to your GP about the cause first. For a facial, think about how your skin feels and bring your questions to a consultation.</p>
          </details>
          <details>
            <summary>Does booking mean I’ve agreed to treatment?<Plus /></summary>
            <p>No. You can ask about risks, alternatives and costs, then decide in your own time.</p>
          </details>
          <details>
            <summary>Do I need to book a course?<Plus /></summary>
            <p>No. Every treatment has a single-session price. Multi-visit courses simply show the full total upfront.</p>
          </details>
        </div>
      </Bloom>
    )
  }

  const activeGroup = CONCERN_GROUPS[topic]
  const matching = data.services.filter((s) => activeGroup.ids.includes(s.id as TreatmentId))
  const currentStudy = treatments[study]

  return (
    <div className="home home1 bloom">
      {/* Preserved signature hero */}
      <section className="horizon in-view" aria-label="PharmaRegen">
        <ChampagneHorizon />
        <TurningLeaf glass />
        <div className="signature">
          <h1>PharmaRegen</h1>
          <p>{copy.homeHeroSubline}</p>
          <a className="explore-glass" href="/treatments" onClick={(e) => go(e, '/treatments')}>
            Explore treatments
          </a>
        </div>
        <a className="descend" href="#hm2-intro" aria-label="Scroll to introduction">
          <ArrowDown strokeWidth={1.3} />
        </a>
      </section>

      {/* Welcome */}
      <section className="hm2-wrap" id="hm2-intro">
        <div className="pr2-glass-lit hm2-glass-band" style={{ textAlign: 'center' }}>
          <h2>{copy.homeWelcomeHeading}</h2>
          <p style={{ marginInline: 'auto' }}>{copy.homeWelcomeBody}</p>
        </div>
      </section>

      {/* Preserved benchmark Hair & Skin cards */}
      <section className="concerns" style={{ paddingTop: 12 }}>
        <h2 style={{ textAlign: 'center' }}>What brings you here?</h2>
        <div className="choices">
          {['Hair', 'Skin'].map((name, i) => (
            <a
              href="/treatments"
              key={name}
              className={i ? 'layers' : 'strands'}
              onClick={(e) => go(e, '/treatments')}
            >
              <ConcernArt hair={!i} />
              <span>{name}<ArrowUpRight strokeWidth={1.4} /></span>
              <small>{i ? 'Texture, hydration and facial care' : 'Thinning hair and scalp care'}</small>
            </a>
          ))}
        </div>
      </section>

      {/* H2/H3 Liquid Glass Science Panel */}
      <section className="hm2-wrap">
        <div className="pr2-glass-lit hm2-glass-band">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28, alignItems: 'center' }}>
            <figure className="specimen" data-paused={paused || !motion} data-study={study} style={{ margin: 0 }}>
              <ScienceArt plasma={study === 'prp'} />
              <figcaption>
                {study === 'prp' ? 'Cellular suspension' : 'Molecular study'} · Abstract illustration
                <button
                  type="button"
                  aria-label={paused ? 'Play illustration' : 'Pause illustration'}
                  onClick={() => setPaused((v) => !v)}
                >
                  {paused ? <Play size={14} /> : <Pause size={14} />}
                </button>
              </figcaption>
            </figure>
            <div>
              <h2>{copy.scienceHeading}</h2>
              <div className="pr2-segments pr2-glass-frosted" role="group" aria-label="Choose science study" style={{ marginBottom: 14 }}>
                <button type="button" aria-pressed={study === 'prp'} onClick={() => setStudy('prp')}>PRP</button>
                <button type="button" aria-pressed={study === 'pn'} onClick={() => setStudy('pn')}>Polynucleotides</button>
              </div>
              <p style={{ color: 'var(--pr2-muted)', lineHeight: 1.6, margin: '0 0 14px' }}>{currentStudy.intro}</p>
              <div className="tr2-actions">
                <a className="pr2-btn" href="/science" onClick={(e) => go(e, '/science')}>
                  Explore full science guide <ArrowRight size={15} />
                </a>
                <a className="pr2-link" href={`/treatments/${study}`} onClick={(e) => go(e, `/treatments/${study}`)}>
                  Read treatment guide <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concern Finder */}
      <section className="hm2-wrap">
        <div className="pr2-glass-lit hm2-glass-band">
          <h2>Find where to start</h2>
          <p>Choose a concern to browse relevant guides. Only a clinical assessment confirms what’s suitable for you.</p>
          <div className="pr2-segments pr2-glass-frosted" role="group" aria-label="Choose a concern">
            {CONCERN_GROUPS.map((g, i) => (
              <button key={g.id} type="button" aria-pressed={topic === i} onClick={() => setTopic(i)}>
                {g.label}
              </button>
            ))}
          </div>
          <div className="hm2-finder-grid">
            {matching.map((s) => (
              <a
                key={s.id}
                href={`/treatments/${s.id}`}
                className="hm2-finder-item"
                onClick={(e) => go(e, `/treatments/${s.id}`)}
              >
                <div>
                  <strong>{s.name}</strong>
                  <small>{s.enabled ? `${money(s.prices[1])} per session` : 'Information only'}</small>
                </div>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* H3 Curated imagery strip + Founder trust strip */}
      {concept === 'H3' && (
        <>
          <section className="hm2-wrap">
            <div className="pr2-glass-lit hm2-glass-band">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <h2 style={{ margin: 0 }}>Selected treatment guides</h2>
                <a className="pr2-link" href="/treatments" onClick={(e) => go(e, '/treatments')}>
                  View all 7 treatments <ArrowRight size={14} />
                </a>
              </div>
              <div className="hm2-curated">
                {(['prp', 'pn', 'skinpen', 'platinum'] as TreatmentId[]).map((id) => {
                  const s = data.services.find((x) => x.id === id)
                  if (!s) return null
                  return (
                    <a key={id} href={`/treatments/${id}`} onClick={(e) => go(e, `/treatments/${id}`)}>
                      <div className="hm2-curated-img">
                        <TreatmentVisual design={images[id] || 'C'} treatment={id} animation={images[id] || 'C'} animationsEnabled={motion} />
                      </div>
                      <strong style={{ fontSize: 14.5 }}>{s.name}</strong>
                      <span style={{ fontSize: 13, color: 'var(--pr2-muted)' }}>{money(s.prices[1])} per session</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="hm2-wrap">
            <div className="pr2-glass-lit hm2-founder-strip">
              <div className="hm2-founder-badge" aria-hidden="true">ZG</div>
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>Hi, I’m Zain, the founder of PharmaRegen.</h2>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--pr2-muted)', lineHeight: 1.55 }}>
                  Pharmacist-led consultations with calm pacing and upfront prices. Draft founder profile — live GPhC verification pending.
                </p>
              </div>
              <a className="pr2-btn-quiet" href="/about" onClick={(e) => go(e, '/about')}>
                Meet Zain <ArrowRight size={14} />
              </a>
            </div>
          </section>
        </>
      )}

      {/* 5-step journey */}
      <section className="hm2-wrap">
        <div className="pr2-glass-lit hm2-glass-band">
          <h2>What happens when you visit</h2>
          <ol className="hm2-steps">
            {STEPS.map(([title, body]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="hm2-wrap" style={{ paddingBottom: 92, textAlign: 'center' }}>
        <div className="pr2-glass-lit hm2-glass-band">
          <h2>{copy.homeCtaHeading}</h2>
          <p style={{ marginInline: 'auto' }}>{copy.homeCtaBody}</p>
          <div className="tr2-actions" style={{ justifyContent: 'center' }}>
            <a className="pr2-btn" href="/booking" onClick={(e) => go(e, '/booking')}>
              Book an appointment <ArrowRight size={15} />
            </a>
            <a className="pr2-btn-quiet" href="/pricing" onClick={(e) => go(e, '/pricing')}>
              Check prices first
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
