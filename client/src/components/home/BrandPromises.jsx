import React from 'react'
import { ShieldCheck, Truck, Sparkles } from 'lucide-react'

const PROMISES = [
  {
    icon: Truck,
    title: 'Complimentary Express Shipping',
    description: 'Insured worldwide courier delivery on all orders over $350.',
  },
  {
    icon: ShieldCheck,
    title: '2-Year Craftsmanship Warranty',
    description: 'Comprehensive coverage on stitching, zippers, and brass hardware.',
  },
  {
    icon: Sparkles,
    title: 'Signature Dust Bag & Gift Box',
    description: 'Delivered in an organic cotton storage pouch and linen presentation box.',
  },
]

const BrandPromises = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 border-b border-stone-200/50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {PROMISES.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="p-8 border border-stone-200/80 bg-white/50 hover:bg-white hover:border-[#B45309]/50 hover:shadow-xs hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col items-center"
            >
              <div className="w-12 h-12 mb-5 flex items-center justify-center rounded-full bg-[#F5F2EB] text-[#B45309]">
                <Icon className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-lg text-[#1C1917] mb-2.5 font-normal">
                {item.title}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default BrandPromises