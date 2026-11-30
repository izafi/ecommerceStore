import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { smoothScrollToTop } from '../../utils/scroll'

const TermsFooterNote = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mt-10 p-6 bg-[#F5F2EB] border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs"
    >
      <p className="text-xs text-stone-600">
        Questions regarding these terms or wholesale inquiries?
      </p>
      <Link
        to="/contact"
        onClick={() => smoothScrollToTop(600)}
        className="relative inline-block text-xs uppercase tracking-[0.18em] text-[#1C1917] font-semibold py-1 hover:text-[#B45309] transition-colors cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-[#B45309] after:transition-all after:duration-300"
      >
        Reach Our Legal &amp; Client Desk
      </Link>
    </motion.div>
  )
}

export default TermsFooterNote
