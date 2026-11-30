import React from 'react'
import { motion } from 'framer-motion'

const PageHero = ({ eyebrow, title, subtitle, bgImage }) => {
  return (
    <section
      className={`relative border-b border-stone-200 min-h-[55vh] md:min-h-screen py-20 flex items-center px-6 overflow-hidden ${
        bgImage ? 'bg-[#1C1917] text-[#FAF8F5]' : 'bg-[#F5F2EB] text-[#1C1917]'
      }`}
    >
      {/* Optional Background Image & Warm Luxury Overlay */}
      {bgImage && (
        <>
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src={bgImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />  
          <div className="absolute inset-0 bg-[#1C1917]/55 backdrop-blur-[1px]" />
        </>
      )}

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl  mx-auto text-center">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`text-[11px] uppercase tracking-[0.25em] mb-3 font-medium ${
              bgImage ? 'text-amber-300' : 'text-[#B45309]'
            }`}
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={`font-serif text-3xl md:text-5xl lg:text-6xl font-normal tracking-tight ${
            bgImage ? 'text-[#FAF8F5]' : 'text-[#1C1917]'
          }`}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-4 text-sm md:text-base max-w-xl mx-auto leading-relaxed ${
              bgImage ? 'text-stone-200' : 'text-stone-600'
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}

export default PageHero