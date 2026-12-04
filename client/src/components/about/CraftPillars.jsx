import React from 'react'
import { motion } from 'framer-motion'
import { CRAFT_PILLARS } from './aboutData'

const CraftPillars = () => {
  return (
    <section className="bg-[#F5F2EB] border-y border-stone-200/80 py-20 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium mb-3">
            Guiding Principles
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1C1917] font-normal">
            Three Pillars of the Maison
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRAFT_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -4 }}
              className="bg-[#FAF8F5] border border-stone-200 p-8 md:p-10 transition-shadow duration-300 hover:shadow-sm"
            >
              <span className="text-xs font-mono text-[#B45309] font-semibold">
                {pillar.number}
              </span>
              <h3 className="font-serif text-2xl text-[#1C1917] mt-3 mb-4 font-normal">
                {pillar.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CraftPillars