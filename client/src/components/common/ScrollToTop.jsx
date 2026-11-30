import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { smoothScrollToTop } from '../../utils/scroll'

const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation()
  const [isVisible, setIsVisible] = useState(false)

  // Disable browser's native abrupt scroll restoration so our smooth scroll owns the experience
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Automatically and smoothly glide to the top whenever the route or query changes
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    // Smoothly scroll to top
    smoothScrollToTop(600)
  }, [pathname, search, hash])

  // Show floating button after scrolling down 400px
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTopManual = () => {
    smoothScrollToTop(700)
  }

  return (
    <button
      onClick={scrollToTopManual}
      aria-label="Scroll back to top"
      className={`fixed bottom-8 right-8 z-40 p-3.5 bg-[#1C1917] text-[#FAF8F5] border border-stone-700 shadow-lg hover:bg-[#B45309] transition-all duration-300 cursor-pointer ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4 stroke-[1.75]" />
    </button>
  )
}

export default ScrollToTop
