import React from 'react'

const PrivacySectionBlock = ({ section }) => {
  return (
    <article
      id={section.id}
      className="scroll-mt-32 pb-10 border-b border-stone-200 last:border-b-0"
    >
      <span className="text-xs font-mono text-[#B45309]">{section.number}</span>
      <h2 className="font-serif text-2xl text-[#1C1917] mt-1 mb-4">
        {section.title}
      </h2>
      <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
        {section.paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
    </article>
  )
}

export default PrivacySectionBlock