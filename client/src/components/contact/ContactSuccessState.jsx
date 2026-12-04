import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const ContactSuccessState = ({ submittedData, onReset }) => {
  return (
    <div className="bg-white/80 border border-stone-200 p-10 md:p-14 flex flex-col items-center justify-center text-center h-full min-h-[460px] transition-all duration-300">
      <div className="w-12 h-12 rounded-full bg-[#F5F2EB] text-[#B45309] flex items-center justify-center mb-5">
        <CheckCircle2 className="w-6 h-6 stroke-[1.75]" />
      </div>

      <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium">
        Inquiry Received
      </p>

      <h3 className="font-serif text-3xl text-[#1C1917] mt-2">
        Thank you, {submittedData.fullName}.
      </h3>

      <p className="mt-3 text-sm text-stone-600 max-w-md leading-relaxed">
        Your message regarding{' '}
        <span className="text-[#1C1917] font-medium">{submittedData.topic}</span>{' '}
        has been routed to our client concierge. We will respond to{' '}
        <span className="text-[#1C1917] font-medium">{submittedData.email}</span>{' '}
        shortly.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-8 px-7 py-3 border border-[#1C1917] text-[#1C1917] text-xs uppercase tracking-[0.2em] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors duration-300 cursor-pointer"
      >
        Send Another Message
      </button>
    </div>
  )
}

export default ContactSuccessState