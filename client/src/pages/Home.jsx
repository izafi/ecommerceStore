import React, { useState } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import CategoryStrip from '../components/home/CategoryStrip'
import FeaturedCollection from '../components/home/FeaturedCollection'
import EditorialStory from '../components/home/EditorialStory'
import BrandPromises from '../components/home/BrandPromises'
import { FEATURED_BAGS } from '../components/home/homeData'

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  // MERN/Fullstack compatible data operations
  const displayedBags =
    activeCategory === 'all'
      ? FEATURED_BAGS
      : FEATURED_BAGS.filter((bag) => bag.category === activeCategory)

  const handleAddToCart = (product) => {
    // Integrate logic with context, Redux, or express-based MERN API cart routes here
    console.log('Product added to bag:', product)
  }

  return (
    <div className="bg-[#FAF8F5] text-[#1C1917] overflow-hidden min-h-screen">
      <HeroBanner />

      <CategoryStrip
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <EditorialStory />

      <FeaturedCollection
        products={displayedBags}
        category={activeCategory}
        onAddToCart={handleAddToCart}
      />

      <BrandPromises />
    </div>
  )
}

export default Home