import React from 'react'
import PageHero from '../components/common/PageHero'
import { PRIVACY_SECTIONS } from '../components/privacyPolicy/privacyData'
import PrivacySidebar from '../components/privacyPolicy/PrivacySidebar'
import PrivacySectionBlock from '../components/privacyPolicy/PrivacySectionBlock'

const PrivacyPolicy = () => {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How Atelier Vera collects, safeguards, and respects your personal data."
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <PrivacySidebar
              sections={PRIVACY_SECTIONS}
              lastUpdated="November 1, 2026"
            />
          </div>

          <div className="lg:col-span-8 space-y-10">
            {PRIVACY_SECTIONS.map((section) => (
              <PrivacySectionBlock key={section.id} section={section} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy