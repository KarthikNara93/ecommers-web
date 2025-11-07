import React from 'react'
import ProductList from '../components/ProductList'

export default function HomePage({ products, onAdd }) {
  return (
    <div className="page">
      <h1>Products</h1>
      <ProductList products={products} onAdd={onAdd} />
    </div>
  )
}