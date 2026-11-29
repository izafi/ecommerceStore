import React from 'react'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FaqItem = ({ item, isOpen, onToggle, index = 0 }) => {
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: 0.05 * (index % 4), ease: 'easeOut' }}
      className="border-b border-stone-200"
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-6 flex items-center justify-between text-left gap-4 group cursor-pointer"
      >
        <div>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B45309] mb-1">
            {item.category}
          </span>
          <h3 className="font-serif text-lg md:text-xl text-[#1C1917] group-hover:text-[#B45309] transition-colors">
            {item.question}
          </h3>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 p-1 text-stone-600 group-hover:text-[#B45309] transition-colors"
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 pr-8 text-sm text-stone-600 leading-relaxed">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default FaqItem