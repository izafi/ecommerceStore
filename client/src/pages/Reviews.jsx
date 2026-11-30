import React, { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/common/PageHero'
import { INITIAL_REVIEWS } from '../components/reviews/reviewsData'
import ReviewFilterBar from '../components/reviews/ReviewFilterBar'
import ReviewCard from '../components/reviews/ReviewCard'
import WriteReviewModal from '../components/reviews/WriteReviewModal'
import StarRating from '../components/reviews/StarRating'

// Import Reviews specific Image
import reviewsHero from '../assets/images/reviews-hero.webp'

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
        bgImage={reviewsHero}
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        
        {/* Visual Reviews Banner Card */}
        <div className="bg-[#F5F2EB] border border-stone-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 mb-12 shadow-xs">
          {/* Aesthetic Street Visual coming from Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 h-64 md:h-auto min-h-[220px] relative overflow-hidden"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src={reviewsHero} 
              alt="Natural candid photo of the Atelier Vera tote bag in daily use" 
              className="absolute inset-0 cursor-pointer w-full h-full object-cover" 
            />
          </motion.div>

          {/* Average Rating Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-4 p-8 flex flex-col justify-center items-center md:items-start md:pl-10 md:border-r md:border-stone-200/80"
          >
            <p className="font-serif text-5xl text-[#1C1917]">4.9</p>
            <div className="mt-2.5">
              <StarRating rating={5} />
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-stone-500 text-center md:text-left">
              Based on {reviews.length} Verified Client Reviews
            </p>
          </motion.div>

          {/* Add Review Actions coming from Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 p-8 flex justify-center items-center"
          >
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-3.5 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] hover:bg-[#B45309] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shadow-sm"
            >
              Write a Review
            </button>
          </motion.div>
        </div>

        <ReviewFilterBar
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
          count={filteredReviews.length}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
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
