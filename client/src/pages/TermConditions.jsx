import React from 'react'
import PageHero from '../components/common/PageHero'
import { TERMS_CLAUSES } from '../components/termsConditions/termsData'
import TermsClauseCard from '../components/termsConditions/TermsClauseCard'
import TermsFooterNote from '../components/termsConditions/TermsFooterNote'

const TermConditions = () => {
  return (
    <div>
      <PageHero
        eyebrow="Terms of Service"
        title="Terms & Conditions"
        subtitle="Effective November 2026 — Governing purchases, craftsmanship guarantees, and use of the Atelier Vera store."
      />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-6">
          {TERMS_CLAUSES.map((clause) => (
            <TermsClauseCard key={clause.number} clause={clause} />
          ))}
        </div>

        <TermsFooterNote />
      </section>
    </div>
  )
}

export default TermConditions