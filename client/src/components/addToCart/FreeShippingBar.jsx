import React from 'react'
import { Truck, Check } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from './cartData'
import formatCurrency from '../../utils/formatCurrency'

const FreeShippingBar = ({ subtotal }) => {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const percentage = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const unlocked = remaining === 0

  return (
    <div className="bg-[#F5F2EB] border border-stone-200 px-6 py-4 mb-8">
      <div className="flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-[#1C1917]">
          {unlocked ? (
            <span className="w-5 h-5 rounded-full bg-[#B45309] text-[#FAF8F5] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </span>
          ) : (
            <Truck className="w-4 h-4 text-[#B45309] shrink-0" />
          )}

          {unlocked ? (
            <p className="tracking-wide">
              You have unlocked{' '}
              <span className="font-semibold">
                Complimentary Express Worldwide Shipping
              </span>
              .
            </p>
          ) : (
            <p className="tracking-wide">
              Add{' '}
              <span className="font-semibold text-[#B45309]">
                {formatCurrency(remaining)}
              </span>{' '}
              more to unlock complimentary express shipping.
            </p>
          )}
        </div>

        <span className="text-[11px] font-mono text-stone-500 shrink-0">
          {Math.round(percentage)}%
        </span>
      </div>

      {/* Animated Progress Track */}
      <div className="mt-3 h-1 w-full bg-stone-200 overflow-hidden">
        <div
          className="h-full bg-[#1C1917] transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default FreeShippingBar