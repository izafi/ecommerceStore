import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import StarRating from './StarRating'

const ReviewCard = ({ review }) => {
  return (
    <article className="bg-white/70 border border-stone-200 p-7 md:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <StarRating rating={review.rating} />
          <span className="text-xs text-stone-400">{review.date}</span>
        </div>

        <h3 className="font-serif text-xl text-[#1C1917] mb-2">
          {review.title}
        </h3>

        <p className="text-sm text-stone-600 leading-relaxed mb-6">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
            {review.name}
          </p>
          <p className="text-xs text-stone-500 mt-0.5">{review.bagPurchased}</p>
        </div>

        {review.verified && (
          <span className="inline-flex items-center gap-1 text-[11px] text-[#B45309] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified Buyer
          </span>
        )}
      </div>
    </article>
  )
}

export default ReviewCard