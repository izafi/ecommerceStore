import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import heroBanner from '../../assets/images/home/hero-banner.webp'

const HeroBanner = () => {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative h-[calc(100svh-8.5rem)] min-h-[560px] w-full overflow-hidden bg-[#1C1917] lg:h-[calc(100svh-7rem)]">
      <motion.img
        src={heroBanner}
        alt="A structured leather tote carried through a sunlit stone courtyard"
        className="absolute inset-0 h-full w-full object-cover object-[35%_center] sm:object-center"
        loading="eager"
        initial={reduceMotion ? false : { scale: 1.08 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: reduceMotion ? 0 : 1.8, ease: 'easeOut' }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/75 via-[#1C1917]/35 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <motion.div
          className="max-w-2xl"
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.p
            className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-amber-200/90 sm:text-xs"
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
          >
            Atelier Vera · The New Collection
          </motion.p>

          <motion.h1
            className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#FAF8F5] sm:text-6xl md:text-7xl"
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.75, ease: 'easeOut' }}
          >
            A beautiful way to carry your day.
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-stone-200/95 md:text-lg"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
          >
            Thoughtful silhouettes, considered details, and timeless pieces made to stay with you.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
          >
            <a
              href="#categories"
              className="group inline-flex transform cursor-pointer items-center gap-3 bg-[#FAF8F5] px-9 py-5 text-xs font-medium uppercase tracking-[0.2em] text-[#1C1917] transition-all duration-300 hover:bg-[#B45309] hover:text-[#FAF8F5] active:scale-95"
            >
              <span>Explore the collection</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>

            <Link
              to="/about"
              className="inline-flex transform cursor-pointer items-center border border-[#FAF8F5]/60 px-8 py-5 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] transition-all duration-300 hover:border-[#FAF8F5] hover:bg-[#FAF8F5]/10 active:scale-95"
            >
              Discover our craft
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroBanner