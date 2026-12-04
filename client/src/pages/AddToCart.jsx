import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import { INITIAL_CART_ITEMS } from '../components/addToCart/cartData'
import FreeShippingBar from '../components/addToCart/FreeShippingBar'
import CartItemRow from '../components/addToCart/CartItemRow'
import CartSummaryBox from '../components/addToCart/CartSummaryBox'
import EmptyCartState from '../components/addToCart/EmptyCartState'
import cartHero from '../assets/images/cart-hero.jpg'

const AddToCart = () => {
  // Replace with your CartContext / Redux / MERN API state when connecting backend
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS)

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty < 1) return
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    )
  }

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const { subtotal, totalItems } = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => {
        acc.subtotal += item.price * item.quantity
        acc.totalItems += item.quantity
        return acc
      },
      { subtotal: 0, totalItems: 0 }
    )
  }, [cartItems])

  return (
    <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen">
      <PageHero
        eyebrow="Your Selection"
        title="Shopping Bag"
        subtitle="Review your chosen silhouettes before proceeding to complimentary insured checkout."
        bgImage={cartHero}
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        {cartItems.length === 0 ? (
          <EmptyCartState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Shipping Progress + Bag Items */}
            <div className="lg:col-span-7">
              <FreeShippingBar subtotal={subtotal} />

              <div className="border-t border-stone-200">
                {cartItems.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-stone-700 hover:text-[#B45309] transition-colors cursor-pointer group"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5">
              <CartSummaryBox subtotal={subtotal} totalItems={totalItems} />
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default AddToCart