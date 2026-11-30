/**
 * Smoothly scrolls the window to the top using cubic ease-in-out easing.
 * Works across all browsers and doesn't get abruptly interrupted by DOM shifts.
 *
 * @param {number} duration - Duration in milliseconds (default: 600ms)
 */
export const smoothScrollToTop = (duration = 600) => {
  const start = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
  if (start <= 0) return Promise.resolve()

  const startTime = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()
  const root = document.documentElement
  const previousScrollBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'

  // Cubic ease-in-out for a silky smooth, luxury feel
  const easeInOutCubic = (t) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  return new Promise((resolve) => {
    const scrollStep = (currentTime) => {
      const timeElapsed = currentTime - startTime
      const progress = Math.min(timeElapsed / duration, 1)
      const ease = easeInOutCubic(progress)
      const newPosition = Math.round(start * (1 - ease))

      root.scrollTop = newPosition
      document.body.scrollTop = newPosition

      if (progress < 1) {
        requestAnimationFrame(scrollStep)
      } else {
        root.scrollTop = 0
        document.body.scrollTop = 0
        root.style.scrollBehavior = previousScrollBehavior
        resolve()
      }
    }

    requestAnimationFrame(scrollStep)
  })
}
