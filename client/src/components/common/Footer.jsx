import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'
import { smoothScrollToTop } from '../../utils/scroll'

const FOOTER_LINKS = [
  {
    heading: 'The Collection',
    items: [
      { label: 'Shop All Bags', to: '/shop' },
      { label: 'Client Reviews', to: '/reviews' },
      { label: 'Shopping Bag', to: '/add-to-cart' },
      { label: 'Checkout', to: '/checkout' },
    ],
  },
  {
    heading: 'The Maison',
    items: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Concierge', to: '/contact' },
      { label: 'FAQs & Care', to: '/faqs' },
    ],
  },
  {
    heading: 'Legal',
    items: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-conditions' },
    ],
  },
]

const Footer = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const scrollToTop = () => {
    smoothScrollToTop(600)
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#F5F2EB] border-t border-stone-200 text-stone-700">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 space-y-3.5">
            <Logo />
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed max-w-sm">
              Architectural women&apos;s handbags handcrafted in small batches using
              full-grain Italian leather and solid brushed brass hardware.
            </p>

            <div className="pt-1 max-w-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone-900 font-medium mb-2">
                Join the Private List
              </p>

              {submitted ? (
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B45309] py-1.5">
                  <Check className="w-4 h-4" />
                  <span>Thank you for subscribing.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center border-b border-stone-400 focus-within:border-[#1C1917] pb-1.5"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-xs sm:text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="text-stone-800 hover:text-[#B45309] pl-2 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {FOOTER_LINKS.map((group) => (
              <div key={group.heading}>
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#1C1917] font-semibold mb-2.5">
                  {group.heading}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={scrollToTop}
                        className="relative inline-block text-xs sm:text-sm text-stone-600 hover:text-[#1C1917] transition-colors py-0.5 cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-[#1C1917] after:transition-all after:duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} ATELIER VERA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              onClick={scrollToTop}
              className="relative inline-block hover:text-[#1C1917] py-0.5 cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-[#1C1917] after:transition-all after:duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-conditions"
              onClick={scrollToTop}
              className="relative inline-block hover:text-[#1C1917] py-0.5 cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-[#1C1917] after:transition-all after:duration-300"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer