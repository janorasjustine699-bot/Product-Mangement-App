import React from "react";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
      >
        <img
          src={product.img || "src/assets/placeholder.jpg"}
          alt={product.name}
          className="modal-img"
          onError={(e) => (e.target.src = "src/assets/placeholder.jpg")}
        />
        <div className="modal-body">
          <h2 className="modal-title">{product.name}</h2>
          <p className="modal-category">
            <strong>Category:</strong> {product.category}
          </p>
          <p className="modal-spec">
            <strong>Specifications:</strong> {product.spec}
          </p>
          <p className="modal-rating">
            <strong>Rating:</strong> {product.rating}
          </p>
          <p className="modal-price">
            <strong>Price:</strong> ₱ {product.price.toLocaleString()}
          </p>
          <p className="modal-desc">{product.description}</p>

          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
