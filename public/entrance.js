// Decide before the server-rendered hero paints. Storage failures leave it static.
if (location.pathname === '/' && !location.hash && window === window.top) {
  try {
    const key = 'pr-assembly'
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, 'seen')
      if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        document.documentElement.dataset.assembly = ''
        const events = new AbortController()
        const finish = () => {
          delete document.documentElement.dataset.assembly
          events.abort()
        }
        for (const type of ['scroll', 'keydown', 'pointerdown']) {
          addEventListener(type, finish, {signal: events.signal, passive: true})
        }
        addEventListener('animationend', event => {
          if (event.animationName === 'pr-arrive') finish()
        }, {signal: events.signal})
      }
    }
  } catch { /* Keep the complete wordmark visible. */ }
}
