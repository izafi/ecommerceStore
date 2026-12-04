import React from 'react'
import { motion } from 'framer-motion'
import aboutCraft from '../../assets/images/about/about-craft.jpg'
import { BRAND_STATS } from './aboutData'

const BrandManifesto = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Portrait Image with Subtle Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="aspect-[3/4] overflow-hidden border border-stone-200 bg-[#F5F2EB]">
            <img
              src={aboutCraft}
              alt="Italian master artisan hand-stitching a cognac leather bag"
              className="w-full h-full object-cover hover:scale-103 transition-transform duration-1000 ease-out"
            />
          </div>
        </motion.div>

        {/* Right Narrative & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium">
            Our Heritage
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal leading-[1.15]">
            Born in Milan for Women Who Value Substance Over Spectacle.
          </h2>

          <p className="text-sm md:text-base text-stone-600 leading-relaxed">
            Atelier Vera was founded on a simple conviction: a woman’s everyday
            handbag should possess the structural poise of modern architecture
            and the warmth of heirloom leathercraft.
          </p>

          <p className="text-sm md:text-base text-stone-600 leading-relaxed">
            Working directly with third-generation leather artisans in Lombardy
            and Tuscany, we bypass traditional luxury markups to bring
            uncompromised full-grain calfskin, suede linings, and solid brass
            hardware straight from our workbench to your wardrobe.
          </p>

          {/* 4-Item Stat Strip */}
          <div className="pt-8 mt-8 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {BRAND_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl md:text-3xl text-[#1C1917]">
                  {stat.value}
                </p>
                <p className="text-xs text-stone-500 mt-1 tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BrandManifesto