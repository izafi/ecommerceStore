import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ProductCard from '../common/ProductCard'
import { SILHOUETTE_CATEGORIES } from './homeData'

const FeaturedCollection = ({ products, category, onAddToCart }) => {
  const reduceMotion = useReducedMotion()
  const selectedCategory = SILHOUETTE_CATEGORIES.find(
    (item) => item.id === category,
  )
  const title =
    category === 'all' ? 'Signature Bags' : selectedCategory?.label ?? 'Bags'
  const titleWords = title.split(' ')
  const accentWord = titleWords.pop()

  return (
    <section id="signature-collection" className="mx-auto max-w-7xl px-6 py-14 md:py-20">
      <div className="mb-8 text-center md:mb-10">
        <div className="flex items-center gap-4 md:gap-8">
          <motion.span
            aria-hidden="true"
            className="h-px flex-1 origin-right bg-stone-300"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          <motion.h2
            className="flex shrink-0 items-center gap-2 text-lg font-semibold uppercase tracking-[0.08em] text-[#1C1917] sm:text-2xl md:gap-3 md:text-3xl"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {titleWords.length > 0 && <span>{titleWords.join(' ')}</span>}
            <span className="text-[#B45309]">{accentWord}</span>
          </motion.h2>
          <motion.span
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-stone-300"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.12, ease: 'easeOut' }}
        >
          <Link
            to="/shop"
            className="mt-2 inline-flex items-center gap-1.5 border-b border-stone-500 pb-0.5 text-[11px] uppercase tracking-[0.12em] text-stone-600 transition-colors duration-300 hover:border-[#B45309] hover:text-[#B45309] sm:text-xs"
          >
            <span>View all {category === 'all' ? 'bags' : selectedCategory?.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center text-stone-500">
          No bags are available in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {products.map((bag, index) => (
              <motion.div
                key={bag.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : index * 0.06,
                  ease: 'easeOut',
                }}
              >
                <ProductCard product={bag} onAddToCart={onAddToCart} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}

export default FeaturedCollection