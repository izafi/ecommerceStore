import React from 'react'
import { motion } from 'framer-motion'

const FILTERS = ['All Reviews', '5 Stars', '4 Stars']

const ReviewFilterBar = ({ activeFilter, onSelectFilter, count }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-8"
    >
      <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
        Showing {count} {count === 1 ? 'Review' : 'Reviews'}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectFilter(filter)}
              className={`px-4 py-1.5 text-xs uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                  : 'bg-transparent text-stone-700 border-stone-300 hover:border-[#1C1917] hover:text-[#1C1917]'
              }`}
            >
              {filter}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default ReviewFilterBar
