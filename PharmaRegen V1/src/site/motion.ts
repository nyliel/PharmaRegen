/**
 * PharmaRegen lightweight runtime motion coordinator (~55 lines).
 * - Pauses continuous decorative animations when tab is hidden.
 * - Tracks viewport visibility on .base.barrier, .horizon, and .research
 *   so offscreen loops suspend without resetting animation progress.
 * - Detects constrained devices (Save-Data / <=2 cores) once on boot.
 */
export function initMotionEngine(): () => void {
  const root = document.documentElement

  const syncTab = () => {
    root.dataset.tabHidden = document.hidden ? 'true' : 'false'
  }
  syncTab()
  document.addEventListener('visibilitychange', syncTab)

  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (nav.connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)) {
    root.dataset.motionTier = 'reduced'
  }

  let io: IntersectionObserver | null = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          el.dataset.inView = entry.isIntersecting ? 'true' : 'false'
          el.classList.toggle('in-view', entry.isIntersecting)
        }
      },
      { rootMargin: '120px 0px' }
    )
    const targets = document.querySelectorAll('.base.barrier, .horizon, .research')
    targets.forEach((el) => {
      ;(el as HTMLElement).dataset.inView = 'false'
      io!.observe(el)
    })
  }

  return () => {
    document.removeEventListener('visibilitychange', syncTab)
    io?.disconnect()
  }
}
