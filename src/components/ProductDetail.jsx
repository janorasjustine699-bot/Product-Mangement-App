import React from 'react'

export default function ProductDetail({ product }) {
  // ✅ Handle when no product is selected
  if (!product)
    return (
      <div className="detail-box">
        <h3>Product Detail</h3>
        <p>Select a product to see details here.</p>
      </div>
    )

  return (
    <div className="detail-box">
      <h3>{product.name}</h3>

      {/* ✅ Safe image rendering with fallback */}
      <img
        src={product.img || 'src/assets/placeholder.jpg'}
        alt={product.name}
        className="detail-img"
        onError={(e) => (e.target.src = 'src/assets/placeholder.jpg')}
      />

      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>
        <strong>Price:</strong> ₱ {product.price?.toLocaleString() ?? 0}
      </p>
      <p>
        <strong>Quantity:</strong> {product.qty ?? 0}
      </p>
      <p>
        <strong>Rating:</strong> {product.rating?.toFixed(1) ?? 'N/A'}
      </p>
      <p>
        <strong>Specification:</strong> {product.spec}
      </p>
      <p className="desc">{product.description}</p>
    </div>
  )
}
