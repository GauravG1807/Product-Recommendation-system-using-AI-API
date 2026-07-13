import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Settings from "./components/Settings";
import ProductGrid from "./components/ProductGrid";
import ChatAssistant from "./components/ChatAssistant";
import { ProductDetailsModal, ComparisonModal } from "./components/ProductDetails";
import { products } from "./data/products";
import { getRecommendations } from "./utils/aiService";
import { Columns, Brain, Sparkles, X } from "lucide-react";
import "./App.css";

const WELCOME_MESSAGE = {
  sender: "ai",
  text: "Hello! I am Aura, your personal shopping advisor. Tell me what you are looking for (e.g. 'I want a mechanical keyboard for coding' or 'I need a fitness tracker under ₹15,000'), and I will find the best matches from our premium catalog."
};

export default function App() {
  // Config state
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("aura_api_key") || "");
  const [model, setModel] = useState(() => localStorage.getItem("aura_model") || "gemini-1.5-flash");
  
  // UI states
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  
  // Chat & recommendation states
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Save settings handler
  const handleSaveSettings = ({ apiKey: newKey, model: newModel }) => {
    setApiKey(newKey);
    setModel(newModel);
    localStorage.setItem("aura_api_key", newKey);
    localStorage.setItem("aura_model", newModel);
  };

  // Chat message submit handler
  const handleSendMessage = async (text) => {
    // 1. Add user message
    const userMsg = { sender: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    // 2. Fetch AI Recommendations (or fallback)
    try {
      const response = await getRecommendations({
        query: text,
        products,
        apiKey,
        model
      });

      const { explanation, recommendations: newRecs, alternativeSuggestion } = response.data;

      // 3. Add AI response message
      const aiMsg = {
        sender: "ai",
        text: explanation,
        recommendations: newRecs,
        alternativeSuggestion,
        isFallback: response.isFallback
      };

      setMessages(prev => [...prev, aiMsg]);
      setRecommendations(newRecs);
    } catch (err) {
      console.error("Failed to fetch recommendations:", err);
      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "I encountered an error trying to process your recommendations. Please check your network or try again.",
          isError: true
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset active AI filter state
  const handleResetRecommendations = () => {
    setRecommendations([]);
    setMessages([
      WELCOME_MESSAGE,
      {
        sender: "ai",
        text: "Recommendations filter cleared! You can now explore the entire product catalog or ask me for new recommendations."
      }
    ]);
  };

  // Comparison toggle handlers
  const handleToggleCompare = (product) => {
    setCompareList(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      } else {
        if (prev.length >= 3) {
          alert("You can compare up to 3 products at a time.");
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleRemoveCompareProduct = (product) => {
    setCompareList(prev => prev.filter(p => p.id !== product.id));
  };

  return (
    <div className="app-container">
      <Header 
        apiKey={apiKey} 
        onOpenSettings={() => setIsSettingsOpen(true)} 
        recommendedCount={recommendations.length}
      />

      <main className="app-main">
        {/* Sidebar Chat Assistant */}
        <div className="app-sidebar-pane">
          <ChatAssistant
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            products={products}
            onSelectProduct={setSelectedProduct}
            onResetRecommendations={handleResetRecommendations}
            activeRecommendationsCount={recommendations.length}
          />
        </div>

        {/* Catalog Main Panel */}
        <div className="app-content-pane">
          <ProductGrid
            products={products}
            recommendations={recommendations}
            onViewDetails={setSelectedProduct}
            onToggleCompare={handleToggleCompare}
            compareList={compareList}
          />
        </div>
      </main>

      {/* Floating Comparison Drawer Indicator */}
      {compareList.length > 0 && (
        <div className="comparison-bar animate-slide-up">
          <div className="comparison-bar-info">
            <Columns size={16} className="bar-icon" />
            <span>Comparing <strong>{compareList.length}</strong> {compareList.length === 1 ? "product" : "products"}</span>
          </div>
          <div className="comparison-bar-actions">
            <button onClick={() => setCompareList([])} className="btn-bar-clear">
              Clear
            </button>
            <button onClick={() => setIsCompareOpen(true)} className="btn-bar-compare">
              Open Comparison
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        model={model}
        onSave={handleSaveSettings}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Comparison Modal */}
      <ComparisonModal
        compareList={compareList}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemoveProduct={handleRemoveCompareProduct}
      />
    </div>
  );
}
