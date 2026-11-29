import React, { useState } from 'react'
import { X, Star } from 'lucide-react'

const WriteReviewModal = ({ isOpen, onClose, onAddReview }) => {
  const [name, setName] = useState('')
  const [bagPurchased, setBagPurchased] = useState('The Sorella Structured Tote')
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [comment, setComment] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !title.trim() || !comment.trim()) return

    onAddReview({
      id: Date.now(),
      name,
      location: 'Verified Client',
      bagPurchased,
      rating,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      verified: true,
      title,
      comment,
    })

    setName('')
    setTitle('')
    setComment('')
    setRating(5)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-[#FAF8F5] border border-stone-200 p-8 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <h2 className="font-serif text-2xl text-[#1C1917]">Share Your Experience</h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-stone-500 hover:text-[#1C1917]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Star Selector */}
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-stone-600 mb-2">
              Your Rating
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRating(num)}
                  className="p-0.5 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      num <= rating
                        ? 'fill-[#B45309] text-[#B45309]'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-stone-600 mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sophia Laurent"
              className="w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1C1917] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-stone-600 mb-1.5">
              Handbag Silhouette
            </label>
            <select
              value={bagPurchased}
              onChange={(e) => setBagPurchased(e.target.value)}
              className="w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1C1917] focus:outline-none"
            >
              <option>The Sorella Structured Tote</option>
              <option>The Vera Mini Crossbody</option>
              <option>The Solenne Shoulder Bag</option>
              <option>The Lumina Evening Clutch</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-stone-600 mb-1.5">
              Review Headline
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your impression"
              className="w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1C1917] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-stone-600 mb-1.5">
              Review Details
            </label>
            <textarea
              rows="3"
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell others about the leather quality, capacity, and craftsmanship..."
              className="w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1C1917] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] transition-colors cursor-pointer"
          >
            Publish Review
          </button>
        </form>
      </div>
    </div>
  )
}

export default WriteReviewModal