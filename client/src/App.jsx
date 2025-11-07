import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import axios from 'axios'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'

const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState({ items: [], total: 0 })

  useEffect(() => { fetchProducts(); fetchCart(); }, [])

  async function fetchProducts() {
    const res = await axios.get(`${API}/api/products`)
    setProducts(res.data)
  }

  async function fetchCart() {
    const res = await axios.get(`${API}/api/cart`)
    setCart(res.data)
  }

  async function addToCart(productId) {
    await axios.post(`${API}/api/cart`, { productId, qty: 1 })
    fetchCart()
  }

  async function removeItem(id) {
    await axios.delete(`${API}/api/cart/${id}`)
    fetchCart()
  }

  async function checkout(payload) {
    const res = await axios.post(`${API}/api/checkout`, payload)
    return res.data.receipt
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Header cartItemCount={cart.items.length} />
        <main>
          <Routes>
            <Route path="/" element={
              <HomePage products={products} onAdd={addToCart} />
            } />
            <Route path="/cart" element={
              <CartPage 
                cart={cart} 
                onRemove={removeItem}
                onCheckout={checkout}
                onRefresh={fetchCart}
              />
            } />
          </Routes>
        </main>
        <footer className="footer">Built for Vibe Commerce screening</footer>
      </div>
    </BrowserRouter>
  )
}
