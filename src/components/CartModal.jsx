import React from "react";

export default function CartModal({
  open,
  onClose,
  cart,
  changeQty,
  remove,
  clear,
  total,
  onCheckout,
}) {
  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-modal"
        onClick={(e) => e.stopPropagation()} // prevent overlay click close
      >
        <div className="cart-header">
          <h2>🛒 Shopping Cart</h2>
          <button className="close-cart" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <p style={{ textAlign: "center", color: "#64748b" }}>
              Your cart is empty.
            </p>
          ) : (
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.img || "src/assets/placeholder.jpg"}
                    alt={item.name}
                    className="cart-thumb"
                    onError={(e) => (e.target.src = "src/assets/placeholder.jpg")}
                  />
                  <div className="cart-info">
                    <h4>{item.name}</h4>
                    <p>₱ {item.price.toLocaleString()}</p>
                  </div>
                  <div className="cart-controls">
                    <button
                      className="dec"
                      onClick={() => changeQty(item.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button
                      className="inc"
                      onClick={() => changeQty(item.id, +1)}
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => remove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            Total: ₱ {total.toLocaleString()}
          </div>
          <div>
            <button className="clear-btn" onClick={clear}>
              Clear Cart
            </button>
            <button className="checkout-btn" onClick={onCheckout}>
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
