import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'

const FOOTER_LINKS = [
  {
    heading: 'The Collection',
    items: [
      { label: 'Shop All Bags', to: '/shop' },
      { label: 'Client Reviews', to: '/reviews' },
      { label: 'Shopping Bag', to: '/cart' },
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

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#F5F2EB] border-t border-stone-200 text-stone-700">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 space-y-5">
            <Logo />
            <p className="text-sm text-stone-600 leading-relaxed max-w-sm">
              Architectural women&apos;s handbags handcrafted in small batches using
              full-grain Italian leather and solid brushed brass hardware.
            </p>

            <div className="pt-2 max-w-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone-900 font-medium mb-3">
                Join the Private List
              </p>

              {submitted ? (
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B45309] py-2">
                  <Check className="w-4 h-4" />
                  <span>Thank you for subscribing.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center border-b border-stone-400 focus-within:border-[#1C1917] pb-2"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="text-stone-800 hover:text-[#B45309] pl-2 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_LINKS.map((group) => (
              <div key={group.heading}>
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#1C1917] font-semibold mb-4">
                  {group.heading}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-stone-600 hover:text-[#B45309] transition-colors"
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
        <div className="mt-16 pt-8 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} ATELIER VERA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-stone-900">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="hover:text-stone-900">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer