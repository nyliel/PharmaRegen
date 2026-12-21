import { useEffect, useRef, useState } from 'react'
import { TurningLeaf } from '../TurningLeaf'
import './navbar-v2.css'

const DESTINATIONS = [
  ['/treatments', 'Treatments'],
  ['/science', 'Our science'],
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
] as const

export type NavbarV2Props = {
  path: string
  scoped?: boolean
  onNavigate?: (href: string) => void
  scrollRoot?: React.RefObject<HTMLElement | null>
  motion?: boolean
}

export function NavbarV2({ path, scoped = false, onNavigate, scrollRoot, motion = true }: NavbarV2Props) {
  const hostRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const active =
    path.startsWith('/treatments/') || ['/compare', '/skin', '/hair'].includes(path) ? '/treatments' : path

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let compact = false
    let raf = 0

    const getScrollY = () => {
      if (scrollRoot?.current) return scrollRoot.current.scrollTop
      return window.scrollY
    }

    const apply = () => {
      raf = 0
      const y = getScrollY()
      // Hysteresis thresholds prevent flicker near the boundary without any setTimeout lag
      const next = compact ? y > 24 : y > 56
      if (next !== compact) {
        compact = next
        host.dataset.compact = compact ? 'true' : 'false'
      }
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(apply)
    }

    const target: Window | HTMLElement = scrollRoot?.current ?? window
    apply()
    target.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      target.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [scrollRoot])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!hostRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return
    e.preventDefault()
    setOpen(false)
    onNavigate(href)
  }

  return (
    <header
      ref={hostRef}
      className={`pr2-nav-host${scoped ? ' is-scoped' : ''}`}
      data-compact="false"
      data-motion={motion ? 'on' : 'off'}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="pr2-nav-shell">
        <nav aria-label="Main" className="pr2-nav-bar">
          <a
            href="/"
            className="pr2-nav-logo"
            aria-label="PharmaRegen home"
            aria-current={path === '/' ? 'page' : undefined}
            onClick={(e) => handleLink(e, '/')}
          >
            <TurningLeaf />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="pr2-nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="pr2-nav-menu"
            onClick={() => setOpen((v) => !v)}
          />

          <div className="pr2-nav-links" id="pr2-nav-menu" data-open={open}>
            {DESTINATIONS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? (path === href ? 'page' : 'location') : undefined}
                onClick={(e) => handleLink(e, href)}
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="/booking"
            className="pr2-nav-book"
            aria-current={path === '/booking' ? 'page' : undefined}
            onClick={(e) => handleLink(e, '/booking')}
          >
            Book appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
