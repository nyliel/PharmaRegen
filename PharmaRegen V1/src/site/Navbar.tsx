import { useEffect, useRef, useState } from 'react'
import { TurningLeaf } from '../TurningLeaf'

const DESTINATIONS = [
  ['/treatments', 'Treatments'],
  ['/science', 'Our science'],
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
] as const

export function Navbar({ path }: { path: string }) {
  const headerRef = useRef<HTMLElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  const active =
    path.startsWith('/treatments/') || ['/compare', '/skin', '/hair'].includes(path)
      ? '/treatments'
      : path

  function moveHighlight(target?: HTMLElement | null) {
    const group = linksRef.current
    if (!group) return
    const link = target ?? group.querySelector<HTMLElement>('[aria-current]')
    if (link) {
      group.style.setProperty('--offset', `${link.offsetLeft}px`)
      group.style.setProperty('--size', `${link.offsetWidth}px`)
    }
    group.toggleAttribute('data-lit', !!link)
  }

  // Dedicated passive scroll + next-frame rAF listener with hysteresis (zero setTimeout lag)
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    let compact = false
    let raf = 0

    const apply = () => {
      raf = 0
      const y = window.scrollY
      const next = compact ? y > 24 : y > 56
      if (next !== compact) {
        compact = next
        el.dataset.compact = compact ? 'true' : 'false'
      }
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Measure active link highlight on route change or resize only (not during scroll)
  useEffect(() => {
    moveHighlight()
    const onResize = () => moveHighlight()
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [active])

  useEffect(() => {
    if (!open) return
    const onOutside = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className="pr-mast"
      ref={headerRef}
      data-compact="false"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <nav aria-label="Main" className="pr-bar">
        <a
          href="/"
          className="pr-leaf"
          aria-label="PharmaRegen home"
          aria-current={path === '/' ? 'page' : undefined}
        >
          <TurningLeaf />
        </a>
        <button
          type="button"
          className="pr-toggle"
          ref={toggleRef}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="primary-links"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        />
        <div
          className="pr-links"
          id="primary-links"
          ref={linksRef}
          data-open={open}
          onPointerLeave={() => moveHighlight(linksRef.current?.querySelector('a:focus-visible'))}
          onBlur={() => moveHighlight(linksRef.current?.querySelector('a:hover'))}
        >
          {DESTINATIONS.map(([href, title]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? (path === href ? 'page' : 'location') : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') moveHighlight(e.currentTarget)
              }}
              onFocus={(e) => moveHighlight(e.currentTarget)}
            >
              {title}
            </a>
          ))}
        </div>
        <a
          href="/booking"
          className="pr-reserve"
          aria-current={path === '/booking' ? 'page' : undefined}
        >
          Book appointment
        </a>
      </nav>
    </header>
  )
}
