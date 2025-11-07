import React from 'react'
import Cart from '../components/Cart'

export default function CartPage({ cart, onRemove, onCheckout, onRefresh }) {
  return (
    <div className="page">
      <h1>Shopping Cart</h1>
      <Cart 
        cart={cart} 
        onRemove={onRemove} 
        onCheckout={onCheckout}
        onRefresh={onRefresh}
      />
    </div>
  )
}