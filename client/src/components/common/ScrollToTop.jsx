
import React, { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { smoothScrollToTop } from '../../utils/scroll'

const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(() => window.scrollY > 400)
  const navigationInProgress = useRef(false)
  const pendingNavigation = useRef(null)

  // Disable browser's default scroll restoration
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto'
      }
    }
  }, [])

  // Handle route and hash navigation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hash) {
        const element = document.getElementById(
          decodeURIComponent(hash.slice(1))
        )

        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
          return
        }
      }

      smoothScrollToTop(300)
    }, 0)

    return () => clearTimeout(timer)
  }, [pathname, search, hash])

  // Scroll to the top before mounting a destination route and its entrance animations.
  useEffect(() => {
    const handleInternalNavigation = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const link = target.closest('a[href]')
      if (
        !link ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      ) {
        return
      }

      const destination = new URL(link.href, window.location.href)
      if (
        destination.origin !== window.location.origin ||
        destination.hash ||
        !destination.pathname.startsWith('/')
      ) {
        return
      }

      event.preventDefault()
      pendingNavigation.current = `${destination.pathname}${destination.search}`
      if (navigationInProgress.current) return

      navigationInProgress.current = true
      smoothScrollToTop(600).then(() => {
        navigate(pendingNavigation.current)
        pendingNavigation.current = null
        navigationInProgress.current = false
      })
    }

    document.addEventListener('click', handleInternalNavigation, true)
    return () => {
      document.removeEventListener('click', handleInternalNavigation, true)
    }
  }, [navigate])

  // Handle floating button visibility
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', toggleVisibility, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  // Manual scroll to top
  const scrollToTopManual = () => {
    smoothScrollToTop(700)
  }

  return (
    <button
      onClick={scrollToTopManual}
      aria-label="Scroll back to top"
      className={`fixed bottom-8 right-8 z-40 p-3.5
        bg-[#1C1917] text-[#FAF8F5]
        border border-stone-700 shadow-lg
        hover:bg-[#B45309]
        transition-all duration-300 cursor-pointer
        ${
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
