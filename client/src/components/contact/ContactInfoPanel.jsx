import React from 'react'
import { CONTACT_DETAILS } from './contactData'

const ContactInfoPanel = () => {
  return (
    <div className="bg-[#F5F2EB] border border-stone-200 p-8 md:p-10 flex flex-col justify-between h-full">
      <div>
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium mb-3">
          Direct Assistance
        </p>
        <h2 className="font-serif text-2xl md:text-3xl text-[#1C1917] font-normal leading-snug">
          At Your Service
        </h2>
        <p className="mt-4 text-sm text-stone-600 leading-relaxed">
          Whether you are selecting your first silhouette, tracking a parcel, or
          scheduling a private showroom visit, our team is delighted to assist.
        </p>

        <div className="mt-8 pt-8 border-t border-stone-200/90 space-y-6">
          {CONTACT_DETAILS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#FAF8F5] border border-stone-200 text-[#B45309]">
                  <Icon className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#1C1917] mt-0.5">
                    {item.value}
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">{item.subtext}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-stone-200/90">
        <p className="text-xs text-stone-500 leading-relaxed">
          For urgent order modifications, please include your{' '}
          <span className="text-[#1C1917] font-medium">AV-Order Number</span> in
          the subject line.
        </p>
      </div>
    </div>
  )
}

export default ContactInfoPanel