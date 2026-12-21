// Decide before first paint. A deep link should go straight to its destination.
if (location.pathname === '/' && !location.hash) {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  const review = local && new URLSearchParams(location.search).has('replay')
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  const key = 'pr-assembly'
  const refresh = performance.getEntriesByType('navigation')[0]?.type === 'reload'
  let seen = false
  try { seen = sessionStorage.getItem(key) === 'complete' } catch { /* Storage is optional. */ }

  if (review) {
    history.scrollRestoration = 'manual'
    addEventListener('DOMContentLoaded', () => {
      const button = document.createElement('button')
      button.className = 'assembly-replay'
      button.textContent = 'Replay entrance'
      button.onclick = () => {
        if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
        location.reload()
      }
      document.body.append(button)
    })
  }
  if (motion.matches && (!seen || review || (local && refresh))) {
    const root = document.documentElement
    const events = new AbortController()
    const options = {signal: events.signal, passive: true}
    const finish = () => {
      if (!review) {
        try { sessionStorage.setItem(key, 'complete') } catch { /* Keep navigation usable. */ }
      }
      delete root.dataset.assembly
      events.abort()
    }
    root.dataset.assembly = document.hidden ? 'waiting' : ''
    document.addEventListener('visibilitychange', () => {
      root.dataset.assembly = document.hidden ? 'waiting' : ''
    }, options)
    motion.addEventListener('change', finish, options)
    addEventListener('scroll', () => { if (scrollY > 1) finish() }, options)
    addEventListener('keydown', event => { if (event.key === 'Tab' || event.key === 'Escape') finish() }, options)
    addEventListener('pointerdown', event => { if (event.target.closest('a,button')) finish() }, options)
    addEventListener('animationend', event => {
      if (event.animationName !== 'pr-arrive') return
      try { sessionStorage.setItem(key, 'complete') } catch { /* Keep navigation usable. */ }
      finish()
    }, options)
  }
}
