import React from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/common/PageHero'
import { TERMS_CLAUSES } from '../components/termsConditions/termsData'
import TermsClauseCard from '../components/termsConditions/TermsClauseCard'
import TermsFooterNote from '../components/termsConditions/TermsFooterNote'

// Import Terms Visual
import termsHero from '../assets/images/terms-hero.webp'

const TermConditions = () => {
  return (
    <div>
      <PageHero
        eyebrow="Terms of Service"
        title="Terms & Conditions"
        subtitle="Effective November 2026 — Governing purchases, craftsmanship guarantees, and use of the Atelier Vera store."
        bgImage={termsHero}
      />

      <section className="max-w-4xl mx-auto px-6 py-16">
        
        {/* Large Cinematic Landscape Placement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 border cursor-pointer border-stone-200 overflow-hidden shadow-xs relative"
        >
          <motion.img 
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.7 }}
            src={termsHero} 
            alt="Handbag displayed on a sculptural stone slab pedestal in warm afternoon natural light" 
            className="w-full h-64 md:h-80 object-cover" 
          />
        </motion.div>

        <div className="space-y-6 cursor-pointer">
          {TERMS_CLAUSES.map((clause, index) => (
            <TermsClauseCard key={clause.number} clause={clause} index={index} />
          ))}
        </div>

        <TermsFooterNote />
      </section>
    </div>
  )
}

export default TermConditions
