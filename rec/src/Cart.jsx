import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";

function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // Checkout Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !address || !cardNumber) {
      alert("Please fill in all checkout fields.");
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="container" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <div className="modal-content" style={{ margin: "0 auto" }}>
          <div className="modal-icon-wrapper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="modal-title">Order Placed Successfully!</h2>
          <p className="modal-text">
            Thank you for your purchase, {name}. A confirmation email has been sent to {email}.
            Your devices will be dispatched soon.
          </p>
          <Link to="/products" className="btn btn-primary" onClick={() => setOrderPlaced(false)}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">Shopping Cart</h1>
      <p className="subtitle">Manage items in your cart and complete checkout</p>

      {cart.length === 0 ? (
        <div className="empty-state">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          <h3>Your cart is empty.</h3>
          <p style={{ color: "var(--text-secondary)", margin: "10px 0 24px" }}>
            Add some smartphones from our catalog to get started.
          </p>
          <Link to="/products" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items List */}
          <div className="cart-items-container">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">
                  <img src={item.img} alt={`${item.name} ${item.model}`} />
                </div>

                <div className="cart-item-info">
                  <h3 className="cart-item-title">{item.name} {item.model}</h3>
                  <div className="cart-item-model">Unit Price: Rs. {item.price.toLocaleString()}/-</div>
                </div>

                <div className="cart-qty-controls">
                  <button
                    className="cart-qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="cart-qty-val">{item.quantity}</span>
                  <button
                    className="cart-qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-price">
                  Rs. {(item.price * item.quantity).toLocaleString()}/-
                </div>

                <button
                  className="btn-icon-only"
                  style={{ border: "none", color: "var(--error)", background: "rgba(239, 68, 68, 0.1)" }}
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary Panel */}
          <div className="cart-summary">
            <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "20px" }}>Order Summary</h3>
            <div className="summary-row">
              <span>Items Total</span>
              <span>Rs. {cartTotal.toLocaleString()}/-</span>
            </div>
            <div className="summary-row">
              <span>Shipping & Delivery</span>
              <span style={{ color: "var(--success)" }}>FREE</span>
            </div>
            <div className="summary-row total">
              <span>Total Price</span>
              <span>Rs. {cartTotal.toLocaleString()}/-</span>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "10px" }}
              onClick={() => setShowCheckout(true)}
            >
              Checkout Now
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal Dialog */}
      {showCheckout && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ textAlign: "left", maxWidth: "450px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: "800" }}>Shipping & Payment</h2>
              <button
                className="btn-icon-only"
                onClick={() => setShowCheckout(false)}
                style={{ background: "transparent", border: "none" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--border-radius-sm)",
                    color: "white",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--border-radius-sm)",
                    color: "white",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Shipping Address
                </label>
                <textarea
                  required
                  placeholder="Street address, City, ZIP code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{
                    width: "100%",
                    height: "80px",
                    padding: "10px 12px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--border-radius-sm)",
                    color: "white",
                    outline: "none",
                    resize: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Credit Card Number
                </label>
                <input
                  type="text"
                  required
                  pattern="\d{16}"
                  maxLength="16"
                  placeholder="16-digit card number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--border-radius-sm)",
                    color: "white",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                Place Order (Rs. {cartTotal.toLocaleString()}/-)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
