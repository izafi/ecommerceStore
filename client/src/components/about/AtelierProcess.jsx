import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ATELIER_STEPS } from './aboutData'

const AtelierProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const currentStep = ATELIER_STEPS[activeIndex]

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium mb-3">
          From Hide to Handbag
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-[#1C1917] font-normal">
          Inside the Making Process
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Interactive Step Selector */}
        <div className="lg:col-span-5 space-y-4">
          {ATELIER_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-left p-6 border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#F5F2EB] border-[#1C1917]'
                    : 'bg-transparent border-stone-200 hover:border-stone-400'
                }`}
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B45309] font-medium">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-[#1C1917] mt-1">
                  {item.title}
                </h3>
                {isSelected && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 text-sm text-stone-600 leading-relaxed"
                  >
                    {item.summary}
                  </motion.p>
                )}
              </button>
            )
          })}
        </div>

        {/* Animated Preview Image */}
        <div className="lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden border border-stone-200 bg-[#F5F2EB] relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentStep.id}
                src={currentStep.image}
                alt={currentStep.title}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AtelierProcess