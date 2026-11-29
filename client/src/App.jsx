import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import AddToCart from './pages/AddToCart'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Reviews from './pages/Reviews'
import Shop from './pages/Shop'
import TermConditions from './pages/TermConditions'
import RootLayout from './layouts/RootLayout'
import Faqs from './pages/Faqs'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/add-to-cart" element={<AddToCart />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/terms-conditions" element={<TermConditions />} />
          <Route path="/faqs" element={<Faqs />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
