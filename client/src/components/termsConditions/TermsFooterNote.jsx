import React from 'react'
import { Link } from 'react-router-dom'

const TermsFooterNote = () => {
  return (
    <div className="mt-10 p-6 bg-[#F5F2EB] border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs text-stone-600">
        Questions regarding these terms or wholesale inquiries?
      </p>
      <Link
        to="/contact"
        className="text-xs uppercase tracking-[0.18em] text-[#1C1917] font-semibold border-b border-[#1C1917] pb-0.5 hover:text-[#B45309] hover:border-[#B45309] transition-colors"
      >
        Reach Our Legal &amp; Client Desk
      </Link>
    </div>
  )
}

export default TermsFooterNote