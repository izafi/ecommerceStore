import React from 'react'
import StarRating from './StarRating'

const RATING_BREAKDOWN = [
  { stars: 5, percentage: 92 },
  { stars: 4, percentage: 6 },
  { stars: 3, percentage: 2 },
  { stars: 2, percentage: 0 },
  { stars: 1, percentage: 0 },
]

const ReviewsSummary = ({ totalReviews, onOpenForm }) => {
  return (
    <div className="bg-[#F5F2EB] border border-stone-200 p-8 md:p-10 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Average Score */}
        <div className="md:col-span-4 text-center md:text-left md:border-r md:border-stone-200 md:pr-8">
          <p className="font-serif text-5xl text-[#1C1917]">4.9</p>
          <div className="mt-2 flex justify-center md:justify-start">
            <StarRating rating={5} />
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-stone-500">
            Based on {totalReviews} Verified Client Reviews
          </p>
        </div>

        {/* Distribution Bars */}
        <div className="md:col-span-5 space-y-2.5">
          {RATING_BREAKDOWN.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-12 text-stone-600">{row.stars} Stars</span>
              <div className="grow h-1.5 bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-[#1C1917]"
                  style={{ width: `${row.percentage}%` }}
                />
              </div>
              <span className="w-8 text-right text-stone-500">{row.percentage}%</span>
            </div>
          ))}
        </div>

        {/* Write Review CTA */}
        <div className="md:col-span-3 flex justify-center md:justify-end">
          <button
            onClick={onOpenForm}
            className="px-6 py-3.5 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] hover:bg-[#B45309] transition-colors cursor-pointer"
          >
            Write a Review
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewsSummary