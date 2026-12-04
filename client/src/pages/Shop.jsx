import React, { useMemo, useState } from 'react'
import PageHero from '../components/common/PageHero'
import { ALL_PRODUCTS } from '../components/shop/shopData'
import ShopFilterBar from '../components/shop/ShopFilterBar'
import ShopProductGrid from '../components/shop/ShopProductGrid'
import shopHero from '../assets/images/shop-hero.jpg'

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === 'all' || item.category === activeCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.color.toLowerCase().includes(query)
      return matchesCat && matchesSearch
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      return 0
    })
  }, [activeCategory, sortBy, searchQuery])

  const handleResetFilters = () => {
    setActiveCategory('all')
    setSearchQuery('')
    setSortBy('featured')
  }

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product)
  }

  return (
    <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen">
     <PageHero
  eyebrow="The Full Collection"
  title="Women's Handbags"
  subtitle="Architectural silhouettes handcrafted from full-grain Italian calfskin."
  bgImage={shopHero}
/>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <ShopFilterBar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={filteredProducts.length}
        />

        <ShopProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onResetFilters={handleResetFilters}
        />
      </section>
    </div>
  )
}

export default Shop