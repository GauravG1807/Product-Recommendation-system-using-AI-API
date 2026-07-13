import React from "react";
import * as Icons from "lucide-react";

export default function ProductCard({ 
  product, 
  isRecommended, 
  recommendationReason, 
  onViewDetails, 
  onToggleCompare, 
  isComparing 
}) {
  // Dynamically look up Lucide icon
  const IconComponent = Icons[product.icon] || Icons.Package;

  return (
    <div 
      className={`product-card ${isRecommended ? "recommended-highlight" : ""}`}
      style={{ "--accent-gradient": product.gradient }}
    >
      {isRecommended && (
        <div className="recommendation-badge-card">
          <Icons.Sparkles size={12} />
          <span>AI Pick</span>
        </div>
      )}

      <div className="product-card-visual" style={{ background: product.gradient }}>
        <IconComponent className="product-visual-icon" size={48} />
      </div>

      <div className="product-card-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <div className="product-rating">
            <Icons.Star size={12} className="star-icon" fill="currentColor" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-tags">
          {product.tags.slice(0, 3).map(tag => (
            <span key={tag} className="tag-pill">#{tag}</span>
          ))}
        </div>

        {isRecommended && recommendationReason && (
          <div className="ai-reason-bubble">
            <div className="reason-header">
              <Icons.Brain size={12} className="ai-icon" />
              <span>Why this fits:</span>
            </div>
            <p className="reason-text">{recommendationReason}</p>
          </div>
        )}
      </div>

      <div className="product-card-footer">
        <span className="product-price">₹{product.price.toLocaleString("en-IN")}</span>
        
        <div className="card-actions">
          <button 
            type="button"
            onClick={() => onToggleCompare(product)}
            className={`action-btn-compare ${isComparing ? "active" : ""}`}
            title={isComparing ? "Remove from comparison" : "Compare product"}
          >
            <Icons.Columns size={16} />
          </button>
          
          <button 
            type="button"
            onClick={() => onViewDetails(product)}
            className="action-btn-primary"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
