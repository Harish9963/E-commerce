import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "./data/products";
import { useCart } from "./context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Product Not Found</h2>
          <p style={{ margin: "16px 0" }}>The product you are looking for does not exist.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="container">
      {/* Back button */}
      <Link
        to="/products"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "var(--text-secondary)",
          textDecoration: "none",
          marginBottom: "30px",
          fontWeight: "600",
          fontSize: "0.95rem",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Catalog
      </Link>

      <div className="detail-grid">
        <div className="detail-img-container">
          <img src={product.img} alt={`${product.name} ${product.model}`} />
        </div>

        <div className="detail-info">
          <div className="detail-brand">{product.brand}</div>
          <h1 className="detail-title">
            {product.name} {product.model}
          </h1>

          <div className="detail-meta">
            <div className="detail-rating">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="none"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>{product.rating} / 5.0</span>
            </div>
            <span style={{ color: "var(--text-muted)" }}>Verified Customer Reviews</span>
          </div>

          <div className="detail-price">Rs. {product.price.toLocaleString()}/-</div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-specs">
            <h3>Technical Specifications</h3>
            <div className="spec-grid">
              <div className="spec-item">
                <span className="spec-label">Display Size & Tech</span>
                <span className="spec-value">{product.specs.screen}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Primary Camera</span>
                <span className="spec-value">{product.specs.camera}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Battery Capacity</span>
                <span className="spec-value">{product.specs.battery}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Storage & RAM</span>
                <span className="spec-value">{product.specs.storage}</span>
              </div>
            </div>
          </div>

          <div className="action-row">
            <button className="btn btn-secondary" onClick={() => addToCart(product)}>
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
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              Add to Cart
            </button>
            <button className="btn btn-primary" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;