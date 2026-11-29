import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <ScrollToTop />
      <Navbar cartCount={2} />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout