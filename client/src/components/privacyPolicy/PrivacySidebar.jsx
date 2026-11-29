import React from 'react'

const PrivacySidebar = ({ sections, lastUpdated }) => {
  return (
    <aside className="space-y-6">
      <div className="bg-[#F5F2EB] p-6 border border-stone-200 shadow-xs">
        <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
          Last Updated
        </p>
        <p className="text-sm font-medium text-[#1C1917] mt-1">{lastUpdated}</p>

        <nav className="mt-6 pt-6 border-t border-stone-200 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-semibold">
            Contents
          </p>
          {sections.map((sec) => (
            <div key={sec.id}>
              <a
                href={`#${sec.id}`}
                className="relative inline-block py-1 text-xs text-stone-600 hover:text-[#1C1917] transition-colors cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-[#B45309] after:transition-all after:duration-300"
              >
                {sec.number}. {sec.title}
              </a>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}

export default PrivacySidebar
