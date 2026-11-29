import React from 'react'
import { Link } from 'react-router-dom'

const FaqSupportBanner = () => {
  return (
    <div className="mt-14 bg-[#F5F2EB] border border-stone-200 p-8 md:p-10 text-center">
      <h3 className="font-serif text-2xl text-[#1C1917]">
        Still have a question?
      </h3>
      <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
        Our client concierge is available Monday through Friday to assist with
        sizing, leather selection, or order inquiries.
      </p>
      <Link
        to="/contact"
        className="inline-block mt-6 px-7 py-3 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] transition-colors"
      >
        Contact Concierge
      </Link>
    </div>
  )
}

export default FaqSupportBanner