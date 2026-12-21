import { ArrowRight } from 'lucide-react'
import { SITE_COPY } from './copy'
import './founder-intro.css'

export function FounderIntro() {
  return (
    <section className="fi-band" aria-labelledby="founder-intro-heading">
      <div className="fi-inner">
        <div
          className="fi-portrait"
          role="img"
          aria-label="Portrait of Zain Ghaffar, founder of PharmaRegen"
        >
          <span className="fi-monogram" aria-hidden="true">ZG</span>
        </div>
        <div className="fi-copy">
          <h2 id="founder-intro-heading">{SITE_COPY.homeFounderHeading}</h2>
          <p>{SITE_COPY.homeFounderBody}</p>
          <a className="textlink" href="/about">
            {SITE_COPY.homeFounderCta} <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
