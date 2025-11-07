import React from 'react'
import { formatPrice } from '../utils/format'

export default function ProductList({ products, onAdd }) {
  return (
    <section className="products">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            <div className="card-image">
              <img src={p.image} alt={p.name} loading="lazy" />
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p className="price">{formatPrice(p.price)}</p>
              <button onClick={() => onAdd(p.id)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
