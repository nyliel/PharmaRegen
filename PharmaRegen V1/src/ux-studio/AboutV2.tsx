import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { FOUNDER_DRAFT } from './copy'
import type { AboutConceptId } from './config'
import './about-v2.css'

export type AboutV2Props = {
  concept: Exclude<AboutConceptId, 'original'>
  onNavigate?: (href: string) => void
}

function PortraitPlaceholder({ bio = false }: { bio?: boolean }) {
  return (
    <div
      className={`ab2-portrait${bio ? ' ab2-portrait-bio' : ''}`}
      role="img"
      aria-label="Reserved portrait frame for Zain Ghaffar — photograph to be supplied"
    >
      <div>
        <div className="ab2-monogram" aria-hidden="true">ZG</div>
        <strong>Zain Ghaffar</strong>
        <span>Founder portrait placeholder (4:5 vertical). Real photograph to be supplied — no AI or stock image used.</span>
      </div>
    </div>
  )
}

function SignatureBlock() {
  return (
    <div className="ab2-signature">
      <span className="ab2-signature-wordmark" title="Typographic wordmark placeholder — not a handwritten signature">
        Zain Ghaffar
      </span>
      <small>{FOUNDER_DRAFT.titlePending}</small>
      <small className="ab2-sig-note">Typographic wordmark placeholder — replace only with Zain’s own signature and permission if desired.</small>
    </div>
  )
}

function CredentialsCard() {
  return (
    <section className="pr2-glass-lit ab2-creds" aria-label="Professional details and verification status">
      <h2>Professional details & verification status</h2>
      <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--pr2-muted)' }}>
        Live General Pharmaceutical Council (GPhC) registration status and Independent Prescribing annotation must be confirmed directly on the register before publishing.
      </p>
      {FOUNDER_DRAFT.credentials.map((c) => (
        <div key={c.label} className="ab2-cred-row">
          <strong>{c.label}</strong>
          <span>{c.value}</span>
          <span className="ab2-cred-status">{c.status}</span>
        </div>
      ))}
    </section>
  )
}

export function AboutV2({ concept, onNavigate }: AboutV2Props) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href)
  }

  return (
    <div className="pr2-page pr2-wrap">
      <div className="pr2-draft-banner" role="note">
        <span>{FOUNDER_DRAFT.draftNotice}</span>
      </div>

      {/* A1 — Personal Founder Introduction & A4 — Signature Hybrid */}
      {(concept === 'A1' || concept === 'A4') && (
        <>
          <section className={`pr2-glass-lit ab2-hero${concept === 'A4' ? ' is-bio' : ''}`}>
            <PortraitPlaceholder bio={concept === 'A4'} />
            <div>
              <h1 style={{ margin: '0 0 14px', font: '500 clamp(2rem, 3.8vw, 3.15rem)/1.08 var(--pr2-sans)', letterSpacing: '-0.035em' }}>
                {FOUNDER_DRAFT.greeting}
              </h1>
              <p style={{ margin: '0 0 18px', fontSize: '1.08rem', lineHeight: 1.62, color: 'var(--pr2-muted)', maxWidth: '56ch' }}>
                {FOUNDER_DRAFT.sections[0].body}
              </p>
              <div className="tr2-actions">
                <a className="pr2-btn" href="/booking" onClick={(e) => go(e, '/booking')}>
                  Arrange a consultation <ArrowRight size={15} />
                </a>
                <a className="pr2-link" href="/treatments" onClick={(e) => go(e, '/treatments')}>
                  Browse treatments <ArrowUpRight size={14} />
                </a>
              </div>
              <SignatureBlock />
            </div>
          </section>

          <div className="ab2-story-grid">
            {FOUNDER_DRAFT.sections.slice(1).map((s) => (
              <article key={s.heading} className={`pr2-glass-lit ab2-section-card${s.isPrompt ? ' is-prompt' : ''}`}>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </article>
            ))}
          </div>

          <CredentialsCard />
        </>
      )}

      {/* A2 — Premium Founder Letter */}
      {concept === 'A2' && (
        <article className="pr2-glass-elevated ab2-letter">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', marginBottom: 28 }}>
            <div style={{ width: 120, flexShrink: 0 }}>
              <PortraitPlaceholder />
            </div>
            <div>
              <h1 style={{ margin: 0, font: '500 clamp(1.9rem, 3.2vw, 2.7rem)/1.1 var(--pr2-sans)', letterSpacing: '-0.03em' }}>
                A note from Zain
              </h1>
              <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--pr2-slate)' }}>
                Founder of PharmaRegen
              </p>
            </div>
          </div>
          <div className="ab2-letter-body">
            <p><strong>{FOUNDER_DRAFT.greeting}</strong></p>
            {FOUNDER_DRAFT.sections.map((s) => (
              <p key={s.heading} style={s.isPrompt ? { color: 'var(--pr2-slate)', fontStyle: 'italic' } : undefined}>
                {s.body}
              </p>
            ))}
          </div>
          <SignatureBlock />
          <div className="tr2-actions" style={{ marginTop: 24 }}>
            <a className="pr2-btn" href="/booking" onClick={(e) => go(e, '/booking')}>
              Arrange a consultation <ArrowRight size={15} />
            </a>
            <a className="pr2-btn-quiet" href="/pricing" onClick={(e) => go(e, '/pricing')}>
              See treatment prices
            </a>
          </div>
        </article>
      )}

      {/* A3 — Clinical Credibility */}
      {concept === 'A3' && (
        <>
          <div className="pr2-intro">
            <h1>Meet the pharmacist behind PharmaRegen</h1>
            <p>
              Before you book any aesthetic treatment, you should know who will assess you, what registration they hold and how they approach risk and evidence.
            </p>
          </div>
          <CredentialsCard />
          <section className="pr2-glass-lit ab2-hero" style={{ marginTop: 24 }}>
            <PortraitPlaceholder />
            <div>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.65rem' }}>{FOUNDER_DRAFT.greeting}</h2>
              <p style={{ margin: '0 0 12px', lineHeight: 1.6, color: 'var(--pr2-ink)' }}>
                {FOUNDER_DRAFT.sections[2].body}
              </p>
              <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--pr2-muted)' }}>
                {FOUNDER_DRAFT.sections[5].body}
              </p>
              <SignatureBlock />
              <div className="tr2-actions">
                <a className="pr2-btn" href="/booking" onClick={(e) => go(e, '/booking')}>
                  Book a consultation <ArrowRight size={15} />
                </a>
                <a className="pr2-link" href="/science" onClick={(e) => go(e, '/science')}>
                  Read our evidence guides <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
