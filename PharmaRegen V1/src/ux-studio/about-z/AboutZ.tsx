import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  CONVERSATION_QA,
  COPY_OPENINGS,
  PHILOSOPHY_PRINCIPLES,
  STORY_CHAPTERS,
  type AboutZId,
  type CopyOpeningId,
  type PortraitFrameId,
  type SignatureStyleId,
} from './about-z-data'
import './about-z.css'

export type AboutZProps = {
  concept: Exclude<AboutZId, 'original'>
  opening: CopyOpeningId
  frame: PortraitFrameId
  signature: SignatureStyleId
  motion: boolean
  onNavigate?: (href: string) => void
}

function Portrait({
  frame,
  tall = false,
  small = false,
  organic = false,
}: {
  frame: PortraitFrameId
  tall?: boolean
  small?: boolean
  organic?: boolean
}) {
  return (
    <div
      className={`az-portrait${tall ? ' is-tall' : ''}${small ? ' is-small' : ''}${organic ? ' is-organic' : ''}`}
      data-frame={organic ? undefined : frame}
      role="img"
      aria-label="Portrait frame reserved for Zain Ghaffar, founder of PharmaRegen"
    >
      <div>
        <div className="az-monogram" aria-hidden="true">ZG</div>
        {!small && (
          <>
            <strong>Zain Ghaffar</strong>
            <span>Portrait to be supplied ({tall ? '3:4' : '4:5'})</span>
          </>
        )}
      </div>
    </div>
  )
}

function Signature({ style }: { style: SignatureStyleId }) {
  return (
    <div className="az-sig">
      {style === 'italic' && <span className="az-sig-italic">Zain Ghaffar</span>}
      {style === 'reveal' && <span className="az-sig-reveal">Zain Ghaffar</span>}
      {style === 'monogram' && (
        <span className="az-sig-monogram">
          <i aria-hidden="true">ZG</i>
          <b>Zain Ghaffar</b>
        </span>
      )}
      {style === 'minimal' && <span className="az-sig-minimal">Zain Ghaffar</span>}
      <span className="az-sig-role">Founder of PharmaRegen</span>
    </div>
  )
}

function Actions({ onNavigate }: { onNavigate?: (href: string) => void }) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }
  return (
    <div className="az-actions">
      <a className="az-btn" href="/booking" onClick={(e) => go(e, '/booking')}>
        Arrange a consultation <ArrowRight size={15} />
      </a>
      <a className="az-link" href="/treatments" onClick={(e) => go(e, '/treatments')}>
        Explore treatments <ArrowUpRight size={14} />
      </a>
    </div>
  )
}

export function AboutZ({ concept, opening, frame, signature, motion, onNavigate }: AboutZProps) {
  const copy = COPY_OPENINGS[opening]
  const rootClass = `az-root${concept === 'Z7' ? ' is-bio' : concept === 'Z2' ? ' is-paper' : ''}`

  return (
    <div className={rootClass} data-motion={motion ? 'on' : 'off'}>
      <div className="az-wrap">
        {/* Z1 — The Personal Introduction */}
        {concept === 'Z1' && (
          <section className="az-z1-grid">
            <Portrait frame={frame} />
            <div>
              <h1 className="az-display">{copy.headline}</h1>
              <p className="az-lead">{copy.lead}</p>
              <p className="az-body" style={{ marginTop: 18 }}>
                Whether you already have a treatment in mind or simply want someone to explain what the evidence shows, we’ll take the time to talk through it properly before you decide.
              </p>
              <Signature style={signature} />
              <Actions onNavigate={onNavigate} />
            </div>
          </section>
        )}

        {/* Z2 — The Founder's Letter (unboxed editorial) */}
        {concept === 'Z2' && (
          <section className="az-z2-layout">
            <aside className="az-z2-margin">
              <Portrait frame={frame} small />
              <span><strong>Zain Ghaffar</strong><br />Founder of PharmaRegen</span>
            </aside>
            <article className="az-z2-letter">
              <h1 className="az-display" style={{ marginBottom: 30 }}>A note before you visit.</h1>
              <p><strong>{copy.headline}</strong></p>
              <p>{copy.lead}</p>
              <p>
                A lot of aesthetic clinic websites make simple questions feel strangely hard to answer. Prices are tucked away behind enquiry forms, technical names replace plain English, and it can feel like you’re expected to buy a course before you’ve even met anyone.
              </p>
              <p>
                I wanted PharmaRegen to feel different. If you’re wondering about thinning hair, scalp comfort or skin texture, you should be able to read what each appointment involves, where the evidence is strong and where it’s still limited.
              </p>
              <p>
                If a treatment isn’t right for you — or if speaking with your GP first makes more sense — I’ll tell you plainly. You’re always welcome to come in, ask whatever is on your mind and take your time deciding.
              </p>
              <Signature style={signature} />
              <Actions onNavigate={onNavigate} />
            </article>
          </section>
        )}

        {/* Z3 — The Founder Story (sticky portrait + narrative chapters) */}
        {concept === 'Z3' && (
          <section className="az-z3-grid">
            <div className="az-z3-sticky">
              <Portrait frame={frame} />
              <Signature style={signature} />
            </div>
            <div>
              <h1 className="az-sans-display">{copy.headline}</h1>
              <p className="az-lead" style={{ marginBottom: 30 }}>{copy.lead}</p>
              {STORY_CHAPTERS.map((ch) => (
                <article key={ch.label} className="az-z3-chapter">
                  <h2>{ch.heading}</h2>
                  <p className="az-body">{ch.body}</p>
                </article>
              ))}
              <Actions onNavigate={onNavigate} />
            </div>
          </section>
        )}

        {/* Z4 — The Portrait Experience (monumental portrait + overlapping serif) */}
        {concept === 'Z4' && (
          <section className="az-z4-stage">
            <div className="az-z4-headline">
              <h1 className="az-display">{copy.headline}</h1>
              <p className="az-lead">{copy.lead}</p>
            </div>
            <Portrait frame={frame} tall />
            <div>
              <p className="az-body">
                I started PharmaRegen around unhurried consultations, clear prices and honest clinical boundaries.
              </p>
              <Signature style={signature} />
              <Actions onNavigate={onNavigate} />
            </div>
          </section>
        )}

        {/* Z5 — The Clinical Philosophy */}
        {concept === 'Z5' && (
          <section style={{ paddingTop: 28 }}>
            <div className="az-z1-grid" style={{ paddingTop: 0 }}>
              <div>
                <h1 className="az-sans-display">{copy.headline}</h1>
                <p className="az-lead">{copy.lead}</p>
                <Signature style={signature} />
              </div>
              <Portrait frame={frame} />
            </div>
            <div className="az-z5-list">
              {PHILOSOPHY_PRINCIPLES.map((p) => (
                <div key={p.number} className="az-z5-row">
                  <span className="az-z5-num">{p.number}</span>
                  <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 500 }}>{p.title}</h2>
                  <p className="az-body" style={{ margin: 0 }}>{p.body}</p>
                </div>
              ))}
            </div>
            <Actions onNavigate={onNavigate} />
          </section>
        )}

        {/* Z6 — The Conversation (natural patient Q&A dialogue) */}
        {concept === 'Z6' && (
          <section className="az-z6-grid">
            <div className="az-z3-sticky">
              <Portrait frame={frame} />
              <Signature style={signature} />
              <Actions onNavigate={onNavigate} />
            </div>
            <div>
              <h1 className="az-display">{copy.headline}</h1>
              <p className="az-lead" style={{ marginBottom: 30 }}>{copy.lead}</p>
              {CONVERSATION_QA.map((item) => (
                <article key={item.q} className="az-z6-qa">
                  <h2>{item.q}</h2>
                  <p className="az-body" style={{ margin: 0 }}>{item.a}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Z7 — Atmospheric Founder Experience (open biomorphic canvas) */}
        {concept === 'Z7' && (
          <section style={{ paddingTop: 28 }}>
            <div className="az-z1-grid">
              <div>
                <h1 className="az-display">{copy.headline}</h1>
                <p className="az-lead">{copy.lead}</p>
                <Signature style={signature} />
                <Actions onNavigate={onNavigate} />
              </div>
              <Portrait frame={frame} organic />
            </div>
            <div className="az-z5-list">
              {PHILOSOPHY_PRINCIPLES.map((p) => (
                <div key={p.number} className="az-z5-row">
                  <span className="az-z5-num">{p.number}</span>
                  <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 500 }}>{p.title}</h2>
                  <p className="az-body" style={{ margin: 0 }}>{p.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Z8 — The Signature Founder Experience */}
        {concept === 'Z8' && (
          <>
            <section className="az-z8-thesis">
              <h1 className="az-display" style={{ maxWidth: '18ch' }}>{copy.headline}</h1>
              <p className="az-lead">{copy.lead}</p>
            </section>
            <section className="az-z1-grid">
              <Portrait frame={frame} tall />
              <div>
                {STORY_CHAPTERS.slice(0, 2).map((ch) => (
                  <article key={ch.label} className="az-z3-chapter" style={{ borderTop: 0, paddingTop: 10 }}>
                    <h2>{ch.heading}</h2>
                    <p className="az-body">{ch.body}</p>
                  </article>
                ))}
                <blockquote className="az-z8-quote">
                  “Clear answers should always come before a booking — and doing nothing is always a valid option.”
                </blockquote>
                <Signature style={signature} />
                <Actions onNavigate={onNavigate} />
              </div>
            </section>
            <div className="az-z5-list">
              {PHILOSOPHY_PRINCIPLES.map((p) => (
                <div key={p.number} className="az-z5-row">
                  <span className="az-z5-num">{p.number}</span>
                  <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 500 }}>{p.title}</h2>
                  <p className="az-body" style={{ margin: 0 }}>{p.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
