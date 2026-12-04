import React from 'react'
import ProductCard from '../common/ProductCard'

const ShopProductGrid = ({ products, onAddToCart, onResetFilters }) => {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center bg-[#F5F2EB] border border-stone-200 px-6">
        <p className="font-serif text-2xl text-[#1C1917]">
          No handbags match your selection.
        </p>
        <p className="mt-2 text-sm text-stone-600">
          Try clearing your search or exploring all silhouettes.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 px-6 py-3 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
      {products.map((bag) => (
        <ProductCard
          key={bag.id}
          product={bag}
          onAddToCart={onAddToCart}
          showDetails
        />
      ))}
    </div>
  )
}

export default ShopProductGrid