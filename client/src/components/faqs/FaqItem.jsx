import React from 'react'
import { Plus, Minus } from 'lucide-react'

const FaqItem = ({ item, isOpen, onToggle }) => {
  return (
    <div className="border-b border-stone-200">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-6 flex items-center justify-between text-left gap-4 group"
      >
        <div>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B45309] mb-1">
            {item.category}
          </span>
          <h3 className="font-serif text-lg md:text-xl text-[#1C1917] group-hover:text-[#B45309] transition-colors">
            {item.question}
          </h3>
        </div>
        <span className="shrink-0 p-1 text-stone-600">
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      {isOpen && (
        <div className="pb-6 pr-8 text-sm text-stone-600 leading-relaxed">
          {item.answer}
        </div>
      )}
    </div>
  )
}

export default FaqItem