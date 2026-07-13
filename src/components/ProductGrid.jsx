import React, { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import { Search, SlidersHorizontal, Sparkles, AlertCircle } from "lucide-react";

export default function ProductGrid({ 
  products, 
  recommendations, 
  onViewDetails, 
  onToggleCompare, 
  compareList 
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showOnlyRecommended, setShowOnlyRecommended] = useState(false);

  // Get list of unique categories
  const categories = useMemo(() => {
    const list = new Set(products.map(p => p.category));
    return ["All", ...Array.from(list)];
  }, [products]);

  // Extract recommended IDs
  const recommendedIds = useMemo(() => {
    return new Set(recommendations.map(r => r.productId));
  }, [recommendations]);

  // Map recommendation reasons
  const recommendationReasons = useMemo(() => {
    const map = {};
    recommendations.forEach(r => {
      map[r.productId] = r.reason;
    });
    return map;
  }, [recommendations]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== "All") {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search query
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Recommended Filter
    if (showOnlyRecommended) {
      result = result.filter(p => recommendedIds.has(p.id));
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, search, showOnlyRecommended, recommendedIds, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("default");
    setShowOnlyRecommended(false);
  };

  return (
    <section className="product-section">
      <div className="catalog-toolbar">
        <div className="search-box-wrapper">
          <Search className="search-icon" size={16} />
          <input
            type="text"
            placeholder="Search catalog by name, category, or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="toolbar-controls">
          <div className="filter-select-wrapper">
            <SlidersHorizontal size={14} className="control-icon" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="toolbar-select"
            >
              <option value="default">Default Sort</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: High to Low</option>
            </select>
          </div>

          {recommendations.length > 0 && (
            <button
              onClick={() => setShowOnlyRecommended(!showOnlyRecommended)}
              className={`btn-recommended-filter ${showOnlyRecommended ? "active" : ""}`}
            >
              <Sparkles size={14} />
              <span>AI Recommendations Only</span>
            </button>
          )}
        </div>
      </div>

      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`category-tab ${selectedCategory === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <AlertCircle size={48} className="empty-icon" />
          <h3>No products found</h3>
          <p>We couldn't find any products matching your active filters. Try broadening your keywords.</p>
          <button onClick={clearFilters} className="btn-secondary">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isRecommended={recommendedIds.has(product.id)}
              recommendationReason={recommendationReasons[product.id]}
              onViewDetails={onViewDetails}
              onToggleCompare={onToggleCompare}
              isComparing={compareList.some(item => item.id === product.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
