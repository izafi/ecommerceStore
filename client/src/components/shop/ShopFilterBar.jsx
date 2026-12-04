import React from 'react'
import { Search, X } from 'lucide-react'
import { SHOP_CATEGORIES, SORT_OPTIONS } from './shopData'

const ShopFilterBar = ({
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  totalCount,
}) => {
  return (
    <div className="border-b border-stone-200 pb-6 mb-10 space-y-6">
      {/* Top Row: Category Pills + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {SHOP_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                    : 'bg-transparent text-stone-700 border-stone-300 hover:border-[#1C1917]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Minimalist Search Input */}
        <div className="relative w-full lg:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search silhouette or color..."
            className="w-full bg-white border border-stone-300 pl-10 pr-8 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#1C1917] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Row: Result Count + Sort Dropdown */}
      <div className="flex items-center justify-between text-xs text-stone-500">
        <p className="uppercase tracking-[0.16em]">
          {totalCount} {totalCount === 1 ? 'Piece' : 'Pieces'}
        </p>

        <div className="flex items-center gap-2">
          <label
            htmlFor="sort-select"
            className="uppercase tracking-[0.16em] text-[11px]"
          >
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent text-[#1C1917] font-medium focus:outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default ShopFilterBar