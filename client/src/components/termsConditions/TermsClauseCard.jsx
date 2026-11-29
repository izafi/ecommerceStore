import React from 'react'

const TermsClauseCard = ({ clause }) => {
  return (
    <div className="bg-white/60 border border-stone-200 p-7 md:p-9">
      <div className="flex items-baseline gap-4 mb-3">
        <span className="text-xs font-mono text-[#B45309] font-semibold">
          ARTICLE {clause.number}
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-[#1C1917]">
          {clause.title}
        </h2>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">{clause.content}</p>
    </div>
  )
}

export default TermsClauseCard