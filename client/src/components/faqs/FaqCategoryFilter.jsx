import React from 'react'

const FaqCategoryFilter = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
      {categories.map((cat) => {
        const isActive = activeCategory === cat
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`px-5 py-2 text-xs uppercase tracking-[0.16em] border transition-colors ${
              isActive
                ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                : 'bg-transparent text-stone-700 border-stone-300 hover:border-[#1C1917]'
            }`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}

export default FaqCategoryFilter