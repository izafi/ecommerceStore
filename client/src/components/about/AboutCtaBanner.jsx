import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ctaVisit from '../../assets/images/about/cta-heritage-visit.jpg'

const AboutCtaBanner = () => {
  return (
    <section className="px-6 pb-20 md:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden bg-[#1C1917] text-center text-[#FAF8F5]"
      >
        <img
          src={ctaVisit}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1C1917]/70" />

        <div className="relative z-10 px-8 py-14 md:px-16 md:py-20">
          <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-amber-300/90">
            Experience Atelier Vera
          </p>

          <h2 className="mx-auto max-w-xl font-serif text-3xl font-normal leading-snug md:text-4xl">
            Discover Silhouettes Crafted to Carry Through Every Season.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-300">
            Explore our current collection online or book a private consultation
            with our Milan concierge.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#FAF8F5] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#1C1917] transition-colors duration-300 hover:bg-[#B45309] hover:text-[#FAF8F5]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex cursor-pointer items-center border border-stone-400 px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] transition-colors duration-300 hover:border-[#FAF8F5]"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default AboutCtaBanner