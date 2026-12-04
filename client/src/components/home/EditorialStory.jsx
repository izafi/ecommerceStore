import React from 'react'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import atelierStory from '../../assets/images/home/atelier-story.webp'

const EditorialStory = () => {
  const reduceMotion = useReducedMotion()

  return (
    <section id="atelier-story" className="px-6 py-8 md:py-14">
      <motion.div
        className="group relative mx-auto min-h-[420px] max-w-7xl overflow-hidden bg-[#1C1917] sm:min-h-[480px]"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={atelierStory}
            alt="Handcrafted leather bags displayed in a sunlit atelier"
            loading="lazy"
            className="h-full w-full object-cover object-[62%_center] transition-transform duration-[8s] ease-out group-hover:scale-[1.06]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/85 via-[#1C1917]/55 to-transparent" />
        <motion.div
          className="relative flex min-h-[420px] max-w-2xl flex-col justify-center px-6 py-12 sm:min-h-[480px] sm:px-12 md:px-16"
          initial={reduceMotion ? false : { opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
        >
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-amber-200/90">
            The Atelier Edit
          </p>
          <h2 className="max-w-xl font-serif text-4xl font-normal leading-tight text-[#FAF8F5] sm:text-5xl md:text-6xl">
            Carry a little more meaning.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-200 md:text-base">
            Thoughtful forms, considered details, and beautiful companions for the everyday.
          </p>
          <a
            href="#signature-collection"
            className="group/cta mt-7 inline-flex w-fit items-center gap-3 bg-[#FAF8F5] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917] transition-colors duration-300 hover:bg-[#B45309] hover:text-[#FAF8F5]"
          >
            Explore the collection
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default EditorialStory