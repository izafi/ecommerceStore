import React from 'react'
import { ShieldCheck, Truck, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const PROMISES = [
  {
    icon: Truck,
    title: 'Complimentary Express Shipping',
    description: 'Insured worldwide courier delivery on all orders over PKR 35,000.',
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
  const reduceMotion = useReducedMotion()

  return (
    <section className="mx-auto max-w-7xl border-b border-stone-200/50 px-6 py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {PROMISES.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              className="flex min-h-64 flex-col items-center border border-stone-200/80 bg-white/50 p-10 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B45309]/50 hover:bg-white hover:shadow-md"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                delay: reduceMotion ? 0 : index * 0.1,
                ease: 'easeOut',
              }}
            >
              <div className="w-12 h-12 mb-5 flex items-center justify-center rounded-full bg-[#F5F2EB] text-[#B45309]">
                <Icon className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="mb-3 font-serif text-xl text-[#1C1917] font-normal">
                {item.title}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default BrandPromises