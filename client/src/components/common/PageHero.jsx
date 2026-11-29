import React from 'react'

const PageHero = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="bg-[#F5F2EB] border-b border-stone-200 py-14 md:py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] mb-3 font-medium">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-3xl md:text-5xl text-[#1C1917] font-normal tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-sm md:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHero