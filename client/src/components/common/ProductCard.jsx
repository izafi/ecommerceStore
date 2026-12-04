import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Check, Star } from 'lucide-react'
import formatCurrency from '../../utils/formatCurrency'

const ProductCard = ({ product, onAddToCart, showDetails = false }) => {
  const [added, setAdded] = useState(false)

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onAddToCart) onAddToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group h-full border border-stone-200/80 bg-white transition-colors duration-300 hover:border-stone-300">
      <div className="relative m-3 aspect-[4/5] overflow-hidden bg-[#F5F2EB] sm:m-4">
        <Link
          to="/shop"
          aria-label={`View ${product.name}`}
          className="absolute inset-0 block cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {product.tag && (
          <span className="absolute top-3.5 left-3.5 bg-[#FAF8F5]/90 backdrop-blur-xs px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#1C1917] font-medium">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`${added ? 'Added' : 'Add'} ${product.name} to bag`}
          className="absolute inset-x-3 bottom-3 py-3 px-4 bg-[#1C1917]/95 text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer hover:bg-[#B45309] md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0"
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Quick Add</span>
            </>
          )}
        </button>
      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <Link
          to="/shop"
          className="block text-sm font-medium leading-snug text-[#1C1917] transition-colors duration-300 group-hover:text-[#B45309] sm:text-base"
        >
          {product.name}
        </Link>

        {showDetails && (
          <div className="mt-2 flex items-center gap-2 text-[11px] text-stone-500">
            <span className="inline-flex items-center gap-1 text-[#B45309]">
              <Star className="h-3 w-3 fill-[#B45309]" />
              <span className="font-medium">{product.rating}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.reviewCount} reviews</span>
          </div>
        )}

        {showDetails && (
          <p className="mt-2 min-h-9 text-xs leading-4 text-stone-500">
            {product.material}
          </p>
        )}

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-stone-100 pt-3">
          <div>
            {showDetails && (
              <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-stone-400">
                Colour
              </p>
            )}
            <p className="text-xs text-stone-600">
              {product.color}
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold text-[#1C1917]">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>
    </article>
  )
}

export default ProductCard