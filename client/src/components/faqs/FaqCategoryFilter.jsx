import React from 'react'
import { motion } from 'framer-motion'

const FaqCategoryFilter = ({ categories, activeCategory, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat
        return (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelect(cat)}
            className={`px-5 py-2 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              isActive
                ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                : 'bg-transparent text-stone-700 border-stone-300 hover:border-[#1C1917] hover:text-[#1C1917]'
            }`}
          >
            {cat}
          </motion.button>
        )
      })}
    </motion.div>
  )
}

export default FaqCategoryFilter