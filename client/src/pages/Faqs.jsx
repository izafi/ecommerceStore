import React, { useState } from 'react'
import PageHero from '../components/common/PageHero'
import { FAQ_DATA } from '../components/faqs/faqData'
import FaqCategoryFilter from '../components/faqs/FaqCategoryFilter'
import FaqItem from '../components/faqs/FaqItem'
import FaqSupportBanner from '../components/faqs/FaqSupportBanner'


const CATEGORIES = ['All', 'Orders & Shipping', 'Leather & Care', 'Returns & Warranty']

const Faqs = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openId, setOpenId] = useState(1)

  const filteredFaqs =
    activeCategory === 'All'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === activeCategory)

  return (
    <div>
      <PageHero
        eyebrow="Client Assistance"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our Italian leather craftsmanship, global delivery, and returns."
      />

      <section className="max-w-3xl mx-auto px-6 py-16">
        <FaqCategoryFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="border-t border-stone-200">
          {filteredFaqs.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>

        <FaqSupportBanner />
      </section>
    </div>
  )
}

export default Faqs