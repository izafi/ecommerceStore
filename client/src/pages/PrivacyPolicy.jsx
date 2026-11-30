import React from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/common/PageHero'
import { PRIVACY_SECTIONS } from '../components/privacyPolicy/privacyData'
import PrivacySidebar from '../components/privacyPolicy/PrivacySidebar'
import PrivacySectionBlock from '../components/privacyPolicy/PrivacySectionBlock'

// Import Privacy Specific Visual
import privacyHero from '../assets/images/privacy-hero.webp'

const PrivacyPolicy = () => {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How Atelier Vera collects, safeguards, and respects your personal data."
        bgImage={privacyHero}
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column coming from Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8 lg:sticky lg:top-32"
          >
            {/* Visual branding card */}
            <div className="border border-stone-200 overflow-hidden bg-white shadow-xs">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={privacyHero} 
                alt="Personal desk space reflecting on digital privacy" 
                className="w-full cursor-pointer h-56 object-cover"
              />
              <div className="p-4 bg-[#F5F2EB] border-t border-stone-200">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-medium">Data Safekeeping</p>
                <p className="text-xs text-stone-500 mt-1">Safekeeping is handstitched into our daily workflow.</p>
              </div>
            </div>

            <PrivacySidebar
              sections={PRIVACY_SECTIONS}
              lastUpdated="November 1, 2026"
            />
          </motion.div>

          {/* Right Column with section blocks coming from Right */}
          <div className="lg:col-span-8 space-y-10">
            {PRIVACY_SECTIONS.map((section, index) => (
              <PrivacySectionBlock key={section.id} section={section} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy
