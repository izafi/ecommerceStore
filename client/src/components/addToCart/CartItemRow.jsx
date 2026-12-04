import React from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import formatCurrency from '../../utils/formatCurrency'

const CartItemRow = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <article className="py-7 border-b border-stone-200 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between transition-opacity duration-300">
      {/* Left: Thumbnail & Details */}
      <div className="flex items-center gap-5">
        <Link
          to="/shop"
          className="w-24 h-32 shrink-0 bg-[#F5F2EB] border border-stone-200 overflow-hidden cursor-pointer group"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div>
          <Link
            to="/shop"
            className="font-serif text-lg md:text-xl text-[#1C1917] hover:text-[#B45309] transition-colors cursor-pointer"
          >
            {item.name}
          </Link>
          <p className="text-xs text-stone-500 mt-1">{item.color}</p>
          {item.hardware && (
            <p className="text-[11px] text-stone-400 mt-0.5">
              Hardware: {item.hardware}
            </p>
          )}
          <p className="text-sm font-medium text-[#1C1917] mt-2 sm:hidden">
            {formatCurrency(item.price * item.quantity)}
          </p>
        </div>
      </div>

      {/* Right: Quantity Stepper, Line Total & Remove */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pl-29 sm:pl-0">
        {/* Quantity Control */}
        <div className="inline-flex items-center border border-stone-300 bg-white">
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
            className="p-2.5 text-stone-700 hover:text-[#1C1917] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          <span className="px-3.5 text-xs font-medium text-[#1C1917] select-none">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
            className="p-2.5 text-stone-700 hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Desktop Line Total */}
        <p className="hidden sm:block w-24 text-right text-sm font-medium text-[#1C1917]">
          {formatCurrency(item.price * item.quantity)}
        </p>

        {/* Remove Button */}
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
          className="p-2 text-stone-400 hover:text-[#B45309] transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4 stroke-[1.75]" />
        </button>
      </div>
    </article>
  )
}

export default CartItemRow