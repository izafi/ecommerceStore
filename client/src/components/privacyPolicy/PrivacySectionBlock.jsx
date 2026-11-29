import React from 'react'
import { motion } from 'framer-motion'

const PrivacySectionBlock = ({ section, index = 0 }) => {
  return (
    <motion.article
      id={section.id}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: 0.05 * (index % 4), ease: [0.16, 1, 0.3, 1] }}
      className="scroll-mt-32 pb-10 border-b border-stone-200 last:border-b-0"
    >
      <span className="text-xs font-mono text-[#B45309] font-medium">{section.number}</span>
      <h2 className="font-serif text-2xl text-[#1C1917] mt-1 mb-4">
        {section.title}
      </h2>
      <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
        {section.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>
    </motion.article>
  )
}

export default PrivacySectionBlock
