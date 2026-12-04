import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Tag } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from './cartData'
import formatCurrency from '../../utils/formatCurrency'

const CartSummaryBox = ({ subtotal, totalItems }) => {
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [promoMessage, setPromoMessage] = useState('')
  const [giftWrap, setGiftWrap] = useState(true)

  const shippingCost =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 2500
  const estimatedTotal = Math.max(0, subtotal - discount + shippingCost)

  const handleApplyPromo = (e) => {
    e.preventDefault()
    if (promoCode.trim().toUpperCase() === 'VERA10') {
      const tenPercent = subtotal * 0.1
      setDiscount(tenPercent)
      setPromoMessage('10% Private Client privilege applied.')
    } else {
      setDiscount(0)
      setPromoMessage('Try code VERA10 for 10% off your first order.')
    }
  }

  return (
    <aside className="bg-[#F5F2EB] border border-stone-200 p-8 lg:sticky lg:top-32">
      <h2 className="font-serif text-2xl text-[#1C1917] font-normal pb-4 border-b border-stone-200">
        Order Summary
      </h2>

      {/* Promo Code Input */}
      <form onSubmit={handleApplyPromo} className="mt-6">
        <label
          htmlFor="promo-input"
          className="block text-[10px] uppercase tracking-[0.2em] text-stone-600 mb-2"
        >
          Privilege Code
        </label>
        <div className="flex gap-2">
          <div className="relative grow">
            <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="promo-input"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="VERA10"
              className="w-full bg-[#FAF8F5] border border-stone-300 pl-9 pr-3 py-2.5 text-xs uppercase tracking-wider text-[#1C1917] placeholder:text-stone-400 focus:border-[#1C1917] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 border border-[#1C1917] text-[#1C1917] text-[11px] uppercase tracking-[0.18em] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
        {promoMessage && (
          <p className="mt-2 text-xs text-[#B45309]">{promoMessage}</p>
        )}
      </form>

      {/* Complimentary Gift Packaging Toggle */}
      <label className="mt-6 pt-5 border-t border-stone-200 flex items-start gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={giftWrap}
          onChange={(e) => setGiftWrap(e.target.checked)}
          className="mt-0.5 accent-[#1C1917] cursor-pointer"
        />
        <span className="text-xs text-stone-600 leading-relaxed">
          Include complimentary{' '}
          <span className="text-[#1C1917] font-medium">
            Atelier Vera Linen Presentation Box &amp; Organic Dust Bag
          </span>
        </span>
      </label>

      {/* Cost Breakdown */}
      <div className="mt-6 pt-6 border-t border-stone-200 space-y-3 text-sm">
        <div className="flex justify-between text-stone-600">
          <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
          <span className="text-[#1C1917]">{formatCurrency(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-[#B45309]">
            <span>Privilege Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}

        <div className="flex justify-between text-stone-600">
          <span>Express Courier Shipping</span>
          <span className="text-[#1C1917]">
            {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
          </span>
        </div>

        <div className="pt-4 border-t border-stone-300 flex justify-between items-baseline">
          <span className="text-xs uppercase tracking-[0.2em] text-[#1C1917] font-semibold">
            Estimated Total
          </span>
          <span className="font-serif text-2xl text-[#1C1917]">
            {formatCurrency(estimatedTotal)}
          </span>
        </div>
      </div>

      {/* Primary Checkout CTA */}
      <Link
        to="/checkout"
        className="mt-7 w-full py-4 px-6 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-3 hover:bg-[#B45309] transition-colors duration-300 cursor-pointer group"
      >
        <span>Proceed to Checkout</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>

      {/* Reassurance Note */}
      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-stone-500">
        <ShieldCheck className="w-4 h-4 text-[#B45309]" />
        <span>Insured delivery &amp; 30-day returns included</span>
      </div>
    </aside>
  )
}

export default CartSummaryBox