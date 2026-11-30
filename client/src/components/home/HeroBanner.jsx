import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import heroBanner from '../../assets/images/home/hero-banner.webp'

const HeroBanner = () => {
  return (
    <section className="relative h-[calc(100svh-8.5rem)] min-h-[520px] w-full overflow-hidden bg-[#1C1917] lg:h-[calc(100svh-7rem)]">
      <img
        src={heroBanner}
        alt="A structured leather tote carried through a sunlit stone courtyard"
        className="absolute inset-0 h-full w-full object-cover object-[35%_center] transition-transform duration-[12s] ease-out hover:scale-[1.03] sm:object-center"
        loading="eager"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/75 via-[#1C1917]/35 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <div className="max-w-xl animate-[fadeInUp_1.2s_ease-out]">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-amber-200/90 mb-4 font-medium transition-all duration-300">
            Atelier Vera · The New Collection
          </p>

          <h1 className="max-w-lg font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl">
            A beautiful way to carry your day.
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-200/95 md:text-base">
            Thoughtful silhouettes, considered details, and timeless pieces made to stay with you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#categories"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#FAF8F5] text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#B45309] hover:text-[#FAF8F5] transition-all duration-300 transform active:scale-95 cursor-pointer group"
            >
              <span>Explore the collection</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>

            <Link
              to="/about"
              className="inline-flex items-center px-7 py-4 border border-[#FAF8F5]/60 text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#FAF8F5]/10 hover:border-[#FAF8F5] transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              Discover our craft
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner