import React from 'react'

const Logo = ({ showText = true }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width="28"
        height="32"
        viewBox="0 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M12 12V9C12 5.68629 14.6863 3 18 3C21.3137 3 24 5.68629 24 9V12"
          stroke="#1C1917"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M6 12H30L32.5 35C32.7 36.6 31.4 38 29.8 38H6.2C4.6 38 3.3 36.6 3.5 35L6 12Z"
          stroke="#1C1917"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="21" r="2.2" fill="#B45309" />
      </svg>

      {showText && (
        <span className="font-serif text-lg md:text-xl tracking-[0.22em] font-medium text-[#1C1917]">
          ATELIER VERA
        </span>
      )}
    </div>
  )
}

export default Logo