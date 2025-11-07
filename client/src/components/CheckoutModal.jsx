import React, { useState } from 'react'

export default function CheckoutModal({ onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function submit(e) {
    e.preventDefault()
    onSubmit({ name, email })
    setName('')
    setEmail('')
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close" onClick={onClose}>×</button>
        <h3>Checkout</h3>
        <form onSubmit={submit}>
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <div className="modal-actions">
            <button type="submit">Confirm Purchase</button>
          </div>
        </form>
      </div>
    </div>
  )
}
