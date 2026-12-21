import { ArrowRight, ArrowUpRight } from 'lucide-react'
import './about-page.css'

/**
 * To add Zain Ghaffar's real photograph later:
 * 1. Save a vertical 4:5 portrait to public/pictures/founder-zain.webp
 * 2. Change FOUNDER_PHOTO_SRC below to '/pictures/founder-zain.webp'
 */
const FOUNDER_PHOTO_SRC: string | null = null

const PRINCIPLES = [
  {
    number: '01',
    title: 'Evidence before trends',
    body: 'If a treatment has limited human evidence or still needs product confirmation — like exosomes — we say so plainly instead of dressing it up with jargon.',
  },
  {
    number: '02',
    title: 'GP first when it matters',
    body: 'Hair thinning or sudden scalp changes can have underlying medical causes. Sometimes the right clinical advice is to speak with your GP before booking anything in clinic.',
  },
  {
    number: '03',
    title: 'No pressure to book a course',
    body: 'Every treatment has a single-session price. Booking a consultation simply gives you room to ask questions, check side effects and decide in your own time.',
  },
]

export function AboutPage() {
  return (
    <section className="z7-page">
      <div className="z7-inner">
        <div className="z7-hero">
          <div>
            <h1 className="z7-title">Hi, I’m Zain, the founder of PharmaRegen.</h1>
            <p className="z7-lead">
              I’m a pharmacist who wanted patients to have a calmer, more honest place to talk through hair, scalp and skin treatments — with clear prices and zero pressure to book a course.
            </p>
            <p className="z7-body">
              Whether you already have a treatment in mind or simply want someone to explain what the evidence shows, we’ll talk through it properly before you decide.
            </p>

            <div className="z7-sig">
              <span className="z7-sig-reveal">Zain Ghaffar</span>
              <span className="z7-sig-role">Founder of PharmaRegen</span>
            </div>

            <div className="z7-actions">
              <a className="pr-cta-btn" href="/booking">
                Arrange a consultation <ArrowRight size={15} />
              </a>
              <a className="pr-inline-link" href="/treatments">
                Explore treatments <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div
            className="z7-portrait"
            role={FOUNDER_PHOTO_SRC ? undefined : 'img'}
            aria-label={FOUNDER_PHOTO_SRC ? undefined : 'Zain Ghaffar, founder of PharmaRegen'}
          >
            {FOUNDER_PHOTO_SRC ? (
              <img
                src={FOUNDER_PHOTO_SRC}
                alt="Zain Ghaffar, founder of PharmaRegen"
                className="z7-photo"
              />
            ) : (
              <span className="z7-monogram" aria-hidden="true">ZG</span>
            )}
          </div>
        </div>

        <div className="z7-principles" aria-label="Our clinical principles">
          {PRINCIPLES.map((p) => (
            <div key={p.number} className="z7-row">
              <span className="z7-num">{p.number}</span>
              <h2>{p.title}</h2>
              <p className="z7-body">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
