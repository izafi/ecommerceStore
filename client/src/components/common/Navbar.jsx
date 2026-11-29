import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Search, ShoppingBag } from 'lucide-react'
import Logo from './Logo'

const LEFT_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
]

const RIGHT_LINKS = [
  { label: 'Reviews', to: '/reviews' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
]

const Navbar = ({ cartCount = 0 }) => {
  const [mobileOpen, setMobileOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-xs uppercase tracking-[0.18em] transition-colors ${
      isActive
        ? 'text-[#B45309] font-semibold'
        : 'text-stone-700 hover:text-[#1C1917]'
    }`

  return (
    <header className="sticky top-0 z-40 w-full shadow-2xs">
      {/* Top Announcement Strip */}
      <section className="flex justify-center items-center text-center py-2 px-4 w-full bg-[#1C1917] text-[#FAF8F5] text-[11px] uppercase tracking-[0.2em]">
        Complimentary Express Worldwide Shipping on Orders Over $350
      </section>

      {/* Bottom Main Navigation */}
      <section className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200 px-6">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          {/* Left: Mobile Button + Desktop Left Nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-1 text-[#1C1917] hover:text-[#B45309]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              {LEFT_LINKS.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link to="/" aria-label="Atelier Vera Home">
            <Logo />
          </Link>

          {/* Right: Desktop Right Nav + Icons */}
          <div className="flex items-center gap-7">
            <nav className="hidden lg:flex items-center gap-7">
              {RIGHT_LINKS.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-4 border-l border-stone-200 pl-5">
              <Link
                to="/shop"
                aria-label="Search Bags"
                className="text-stone-700 hover:text-[#1C1917] transition-colors"
              >
                <Search className="w-4 h-4 stroke-[1.75]" />
              </Link>

              <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="flex items-center gap-1.5 text-stone-800 hover:text-[#B45309] transition-colors"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span className="text-xs font-medium">({cartCount})</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-200 py-6 space-y-4 bg-[#FAF8F5]">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block text-xs uppercase tracking-[0.2em] text-stone-800 hover:text-[#B45309] py-1"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </section>
    </header>
  )
}

export default Navbar