import React, { useState } from 'react'
import PageHero from '../components/common/PageHero'
import { INITIAL_REVIEWS } from '../components/reviews/reviewsData'
import ReviewsSummary from '../components/reviews/ReviewsSummary'
import ReviewFilterBar from '../components/reviews/ReviewFilterBar'
import ReviewCard from '../components/reviews/ReviewCard'
import WriteReviewModal from '../components/reviews/WriteReviewModal'

const Reviews = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS)
  const [activeFilter, setActiveFilter] = useState('All Reviews')
  const [modalOpen, setModalOpen] = useState(false)

  const filteredReviews = reviews.filter((review) => {
    if (activeFilter === '5 Stars') return review.rating === 5
    if (activeFilter === '4 Stars') return review.rating === 4
    return true
  })

  const handleAddReview = (newReview) => {
    setReviews([newReview, ...reviews])
  }

  return (
    <div>
      <PageHero
        eyebrow="Client Impressions"
        title="Verified Reviews"
        subtitle="Reflections from women around the world carrying Atelier Vera handbags."
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <ReviewsSummary
          totalReviews={reviews.length}
          onOpenForm={() => setModalOpen(true)}
        />

        <ReviewFilterBar
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
          count={filteredReviews.length}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <WriteReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddReview={handleAddReview}
      />
    </div>
  )
}

export default Reviews