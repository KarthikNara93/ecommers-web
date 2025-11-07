import React, { useState } from 'react'
import CheckoutModal from './CheckoutModal'

export default function Cart({ cart, onRemove, onCheckout, onRefresh }) {
  const [showCheckout, setShowCheckout] = useState(false)
  const [receipt, setReceipt] = useState(null)

  async function handleCheckout(info) {
    const payload = { ...info, cartItems: cart.items.map(i => ({ productId: i.productId, qty: i.qty })) }
    const r = await onCheckout(payload)
    setReceipt(r)
    setShowCheckout(false)
    onRefresh()
  }

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cart.items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div>
            <ul>
              {cart.items.map(i => (
                <li key={i.id} className="cart-item">
                  <div>
                    <strong>{i.name}</strong>
                    <div className="muted">
                                          ₹{i.price.toFixed(2)} × {i.qty}
                    </div>
                  </div>
                  <div className="actions">
                    <span>₹{i.lineTotal.toFixed(2)}</span>
                        <button onClick={() => onRemove(i.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
        <div className="cart-total">Total: ₹{cart.total.toFixed(2)}</div>
            <div className="cart-actions">
              <button onClick={() => setShowCheckout(true)}>Checkout</button>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
        />
      )}

      {receipt && (
        <div className="receipt">
          <h3>Receipt</h3>
          <div>Order ID: {receipt.id}</div>
              <div>Total: ₹{receipt.total.toFixed(2)}</div>
          <div>Time: {new Date(receipt.timestamp).toLocaleString()}</div>
        </div>
      )}
    </div> // ✅ fixed: now closes properly
  )
}
