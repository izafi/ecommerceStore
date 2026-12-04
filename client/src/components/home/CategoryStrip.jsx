import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { SILHOUETTE_CATEGORIES } from './homeData'

const CategoryStrip = ({ activeCategory, onSelectCategory }) => {
  const reduceMotion = useReducedMotion()

  return (
    <section id="categories" className="bg-[#FAF8F5] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <div>
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#B45309]">
              Find your favorite
            </p>
            <h2 className="font-serif text-4xl font-normal leading-tight text-[#1C1917] md:text-5xl">
              Shop by silhouette
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-stone-500 sm:block">
            Thoughtful shapes for wherever the day takes you.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {SILHOUETTE_CATEGORIES.map((cat, index) => {
            const isActive = activeCategory === cat.id
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isActive}
                className="group min-w-0 cursor-pointer text-left"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-[#F5F2EB] shadow-[0_12px_35px_rgba(28,25,23,0.06)]">
                  <img
                    src={cat.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    className={`absolute inset-x-0 bottom-0 h-1 transition-colors duration-300 ${
                      isActive ? 'bg-[#B45309]' : 'bg-transparent'
                    }`}
                  />
                </span>
                <span className="mt-3 flex items-start justify-between gap-2">
                  <span>
                    <span className="block font-serif text-base text-[#1C1917] transition-colors group-hover:text-[#B45309] sm:text-lg">
                      {cat.label}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-stone-500 sm:text-xs">
                      {cat.description}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-stone-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B45309]" />
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoryStrip