import React from 'react'

const PrivacySidebar = ({ sections, lastUpdated }) => {
  return (
    <aside className="lg:sticky lg:top-32 space-y-6">
      <div className="bg-[#F5F2EB] p-6 border border-stone-200">
        <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
          Last Updated
        </p>
        <p className="text-sm font-medium text-[#1C1917] mt-1">{lastUpdated}</p>

        <nav className="mt-6 pt-6 border-t border-stone-200 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-semibold">
            Contents
          </p>
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="block text-xs text-stone-600 hover:text-[#1C1917] transition-colors"
            >
              {sec.number}. {sec.title}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  )
}

export default PrivacySidebar