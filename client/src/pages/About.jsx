import React from 'react'
import PageHero from '../components/common/PageHero'
import BrandManifesto from '../components/about/BrandManifesto'
import CraftPillars from '../components/about/CraftPillars'
import AtelierProcess from '../components/about/AtelierProcess'
import AboutCtaBanner from '../components/about/AboutCtaBanner'
import aboutHero from '../assets/images/about/about-hero.jpg'

const About = () => {
  return (
    <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen">
      <PageHero
        eyebrow="The Maison"
        title="Our Craft & Story"
        subtitle="Architectural women's leather goods handcrafted in small batches in Milan."
        bgImage={aboutHero}
      />

      <BrandManifesto />

      <CraftPillars />

      <AtelierProcess />

      <AboutCtaBanner />
    </div>
  )
}

export default About