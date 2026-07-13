import React from "react";
import * as Icons from "lucide-react";

export function ProductDetailsModal({ product, isOpen, onClose }) {
  if (!isOpen || !product) return null;

  const IconComponent = Icons[product.icon] || Icons.Package;

  return (
    <div className="modal-overlay">
      <div className="modal-content product-details-modal animate-scale-in">
        <div className="modal-header">
          <div className="title-area">
            <span className="details-category-badge">{product.category}</span>
            <h2>{product.name}</h2>
          </div>
          <button onClick={onClose} className="close-button">
            <Icons.X size={18} />
          </button>
        </div>

        <div className="details-body">
          <div className="details-layout">
            <div className="details-visual-pane" style={{ background: product.gradient }}>
              <IconComponent size={64} className="visual-icon" />
              <span className="price-tag">₹{product.price.toLocaleString("en-IN")}</span>
            </div>

            <div className="details-info-pane">
              <div className="rating-row">
                <div className="stars">
                  <Icons.Star size={16} fill="currentColor" className="star-icon" />
                  <span>{product.rating.toFixed(1)} / 5.0</span>
                </div>
                <span className="rating-label">Customer Rating</span>
              </div>

              <p className="details-desc">{product.description}</p>

              <div className="details-section">
                <h3>Key Features</h3>
                <ul className="features-list">
                  {product.features.map((feature, idx) => (
                    <li key={idx}>
                      <Icons.Check size={14} className="check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="details-specs-section">
            <h3>Specifications</h3>
            <div className="specs-table">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="specs-row">
                  <span className="spec-key">{key}</span>
                  <span className="spec-value">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-secondary">
            Close
          </button>
          <button 
            onClick={() => alert(`Simulated purchase: ${product.name} added to cart!`)} 
            className="btn-primary"
            style={{ background: product.gradient, border: "none" }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export function ComparisonModal({ compareList, isOpen, onClose, onRemoveProduct }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content comparison-modal animate-scale-in">
        <div className="modal-header">
          <div className="title-area">
            <Icons.Columns className="header-icon" size={18} />
            <h2>Compare Products ({compareList.length})</h2>
          </div>
          <button onClick={onClose} className="close-button">
            <Icons.X size={18} />
          </button>
        </div>

        <div className="comparison-body">
          {compareList.length === 0 ? (
            <div className="comparison-empty">
              <Icons.Columns size={48} className="empty-icon" />
              <p>No products selected for comparison.</p>
              <p className="subtext">Click the compare icon (column lines) on product cards to add them here.</p>
            </div>
          ) : (
            <div className="comparison-grid" style={{ gridTemplateColumns: `repeat(${compareList.length}, minmax(220px, 1fr))` }}>
              {compareList.map(product => {
                const IconComponent = Icons[product.icon] || Icons.Package;
                return (
                  <div key={product.id} className="comparison-col">
                    <button 
                      onClick={() => onRemoveProduct(product)} 
                      className="remove-compare-btn"
                      title="Remove product"
                    >
                      <Icons.Trash2 size={14} />
                    </button>

                    <div className="comp-card-visual" style={{ background: product.gradient }}>
                      <IconComponent size={32} />
                    </div>

                    <div className="comp-info-block">
                      <span className="comp-cat">{product.category}</span>
                      <h3 className="comp-name">{product.name}</h3>
                      <span className="comp-price">₹{product.price.toLocaleString("en-IN")}</span>
                      
                      <div className="comp-rating">
                        <Icons.Star size={12} fill="currentColor" className="star-icon" />
                        <span>{product.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="comp-section">
                      <h4>Description</h4>
                      <p className="comp-text-desc">{product.description}</p>
                    </div>

                    <div className="comp-section">
                      <h4>Features</h4>
                      <ul className="comp-features-list">
                        {product.features.map((f, idx) => (
                          <li key={idx}>• {f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="comp-section">
                      <h4>Specs</h4>
                      <div className="comp-specs">
                        {Object.entries(product.specifications).map(([k, v]) => (
                          <div key={k} className="comp-spec-row">
                            <span className="comp-spec-key">{k}:</span>
                            <span className="comp-spec-val">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
