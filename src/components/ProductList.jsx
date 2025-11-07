import React from 'react'

function ProductCard({ p, onView, onInc, onDec, onAddToCart }) {
  const subtotal = p.price * p.qty

  return (
    <div className={`card product-card ${p.qty < 5 ? 'low-stock' : ''}`}>
      <div className="card-image">
        {/* ✅ Fallback image if file not found */}
        <img
          src={p.img || 'src/assets/placeholder.jpg'}
          alt={p.name}
          className="thumb"
          onError={(e) => (e.target.src = 'src/assets/placeholder.jpg')}
        />
      </div>

      <div className="card-body">
        <h3 className="product-title">{p.name}</h3>
        <p className="meta">
          {p.category} · Rating: {p.rating?.toFixed(1) ?? 'N/A'}
        </p>
        <p className="price">₱ {p.price.toLocaleString()}</p>

        <p className="stock">
          Qty: {p.qty}{' '}
          {p.qty < 5 && <span className="badge">Low Stock</span>}
        </p>

        <p className="subtotal">
          Subtotal: ₱ {subtotal.toLocaleString()}
        </p>

        <div className="actions">
          {/* ⚪ View button */}
          <button className="view" onClick={() => onView(p)}>
            View
          </button>

          {/* 🔵 Increase button */}
          <button className="inc" onClick={() => onInc(p.id)}>
            +
          </button>

          {/* 🔴 Decrease button */}
          <button
            className="dec"
            onClick={() => onDec(p.id)}
            disabled={p.qty <= 0}
          >
            -
          </button>

          {/* 🛒 Add to Cart button */}
          <button
            className="primary"
            onClick={() => onAddToCart(p.id)}
            disabled={p.qty <= 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductList({
  products,
  filter,
  onView,
  onInc,
  onDec,
  onAddToCart
}) {
  const filtered =
    filter === 'All'
      ? products
      : products.filter((p) => p.category === filter)

  if (filtered.length === 0) {
    return (
      <p className="no-products">
        No products available in this category.
      </p>
    )
  }

  return (
    <div className="grid products-grid">
      {filtered.map((p) => (
        <ProductCard
          key={p.id}
          p={p}
          onView={onView}
          onInc={onInc}
          onDec={onDec}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}
