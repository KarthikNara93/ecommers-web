import React from 'react'
import { Link } from 'react-router-dom'

export default function Header({ cartItemCount }) {
  return (
    <header className="topbar">
      <div className="header-content">
        <h1>Vibe Commerce</h1>
        <nav>
          <Link to="/" className="nav-link">Shop</Link>
          <Link to="/cart" className="nav-link">
            Cart {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  )
}