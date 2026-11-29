import React from 'react'
import { motion } from 'framer-motion'

const TermsClauseCard = ({ clause, index = 0 }) => {
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, delay: 0.05 * (index % 4), ease: [0.16, 1, 0.3, 1] }}
      className="bg-white/60 border border-stone-200 p-7 md:p-9 shadow-xs hover:border-stone-400/80 transition-colors"
    >
      <div className="flex items-baseline gap-4 mb-3">
        <span className="text-xs font-mono text-[#B45309] font-semibold">
          ARTICLE {clause.number}
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-[#1C1917]">
          {clause.title}
        </h2>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">{clause.content}</p>
    </motion.div>
  )
}

export default TermsClauseCard
