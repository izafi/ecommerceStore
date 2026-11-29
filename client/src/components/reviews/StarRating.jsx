import React from 'react'
import { Star } from 'lucide-react'

const StarRating = ({ rating, size = 'w-4 h-4' }) => {
  return (
    <div className="inline-flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= rating
              ? 'fill-[#B45309] text-[#B45309]'
              : 'fill-transparent text-stone-300'
          }`}
        />
      ))}
    </div>
  )
}

export default StarRating