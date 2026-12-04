import React from 'react'
import PageHero from '../components/common/PageHero'
import ContactInfoPanel from '../components/contact/ContactInfoPanel'
import ContactForm from '../components/contact/ContactForm'
import contactHero from '../assets/images/contact-hero.jpg'

const Contact = () => {
  return (
    <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen">
      <PageHero
        eyebrow="Client Concierge"
        title="Contact Us"
        subtitle="Personal assistance for orders, Italian leather care, and private Milan showroom appointments."
        bgImage={contactHero}
      />

      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5">
            <ContactInfoPanel />
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact