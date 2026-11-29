import React from 'react'

const FILTERS = ['All Reviews', '5 Stars', '4 Stars']

const ReviewFilterBar = ({ activeFilter, onSelectFilter, count }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-8">
      <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
        Showing {count} {count === 1 ? 'Review' : 'Reviews'}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <button
              key={filter}
              onClick={() => onSelectFilter(filter)}
              className={`px-4 py-1.5 text-xs uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                  : 'bg-transparent text-stone-700 border-stone-300 hover:border-[#1C1917]'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ReviewFilterBar