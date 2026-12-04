import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight } from 'lucide-react'

const EmptyCartState = () => {
  return (
    <div className="max-w-lg mx-auto my-12 bg-[#F5F2EB] border border-stone-200 p-12 text-center">
      <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF8F5] border border-stone-200 flex items-center justify-center text-[#B45309] mb-5">
        <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
      </div>

      <h2 className="font-serif text-2xl md:text-3xl text-[#1C1917] font-normal">
        Your Shopping Bag is Empty
      </h2>

      <p className="mt-3 text-sm text-stone-600 leading-relaxed">
        Explore our current collection of architectural Italian leather
        handbags, handcrafted in small batches.
      </p>

      <Link
        to="/shop"
        className="inline-flex items-center gap-2.5 mt-8 px-8 py-4 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] transition-colors duration-300 cursor-pointer group"
      >
        <span>Discover Handbags</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  )
}

export default EmptyCartState