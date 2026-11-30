import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/common/PageHero'
import { FAQ_DATA } from '../components/faqs/faqData'
import FaqCategoryFilter from '../components/faqs/FaqCategoryFilter'
import FaqItem from '../components/faqs/FaqItem'
import { smoothScrollToTop } from '../utils/scroll'

// Import the specific visual asset
import faqsHero from '../assets/images/faqs-hero.webp'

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
        bgImage={faqsHero}
      />

      <section className="max-w-3xl mx-auto px-6 py-16">
        <FaqCategoryFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="border-t border-stone-200 mb-16">
          {filteredFaqs.map((item, index) => (
            <FaqItem
              key={item.id}
              index={index}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>

        {/* Feature Split Banner */}
        <div className="border border-stone-200 overflow-hidden bg-white grid grid-cols-1 md:grid-cols-2 shadow-xs">
          {/* Left Container coming from Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-64 md:h-auto min-h-[340px] relative overflow-hidden"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              src={faqsHero} 
              alt="Artisan with natural Italian leather in our atelier showroom" 
              className="absolute cursor-pointer inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Right Container coming from Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 md:p-12 flex flex-col justify-center text-left bg-[#FAF8F5]"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-medium mb-2.5 block">
              Atelier Support
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-[#1C1917] font-normal leading-tight">
              Have an intricate question?
            </h3>
            <p className="mt-4 text-sm text-stone-600 leading-relaxed max-w-sm">
              Our client concierge is available Monday through Friday to assist with hardware detailing, leather aging, or custom orders.
            </p>
            <Link
              to="/contact"
              onClick={() => smoothScrollToTop(600)}
              className="inline-block self-start mt-8 px-7 py-3 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Contact Concierge
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Faqs
