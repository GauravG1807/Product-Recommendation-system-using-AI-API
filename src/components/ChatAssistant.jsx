import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Brain, ArrowRight, CornerDownRight, RotateCcw } from "lucide-react";

export default function ChatAssistant({ 
  messages, 
  onSendMessage, 
  isLoading, 
  products, 
  onSelectProduct, 
  onResetRecommendations,
  activeRecommendationsCount
}) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "I want a mobile phone under ₹50,000",
    "Best smartphone under ₹30,000",
    "Smart gadgets for my desk setup",
    "Eco-friendly fitness workout gear",
    "Espresso coffee machine under ₹40,000"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  const handleQuickPrompt = (prompt) => {
    if (isLoading) return;
    onSendMessage(prompt);
  };

  // Find product by ID helper
  const getProductById = (id) => products.find(p => p.id === id);

  return (
    <div className="chat-assistant">
      <div className="chat-header">
        <div className="chat-title-group">
          <Brain className="chat-header-icon" size={18} />
          <div>
            <h3>Aura Assistant</h3>
            <span className="chat-status">Online • Ready to advise</span>
          </div>
        </div>
        
        {activeRecommendationsCount > 0 && (
          <button 
            onClick={onResetRecommendations} 
            className="btn-reset-chat"
            title="Reset Recommendations"
          >
            <RotateCcw size={14} />
            <span>Reset View</span>
          </button>
        )}
      </div>

      <div className="chat-messages-container">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`chat-bubble-wrapper ${msg.sender === "user" ? "user-wrapper" : "ai-wrapper"}`}
          >
            <div className={`chat-bubble ${msg.sender === "user" ? "user-bubble" : "ai-bubble"}`}>
              {msg.sender === "ai" && (
                <div className="bubble-ai-avatar">
                  <Sparkles size={12} />
                </div>
              )}
              
              <div className="bubble-content">
                <p className="bubble-text">{msg.text}</p>

                {msg.isFallback && msg.sender === "ai" && (
                  <span className="fallback-tag">
                    Offline Matcher (Heuristics)
                  </span>
                )}

                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="chat-product-recommendations">
                    <div className="rec-title">
                      <CornerDownRight size={12} /> Recommended Items:
                    </div>
                    
                    <div className="chat-product-list">
                      {msg.recommendations.map(rec => {
                        const product = getProductById(rec.productId);
                        if (!product) return null;
                        
                        return (
                          <div key={product.id} className="chat-product-mini-card">
                            <div className="mini-card-icon" style={{ background: product.gradient }}>
                              <Sparkles size={14} className="sparkle-icon" />
                            </div>
                            <div className="mini-card-details">
                              <span className="mini-card-category">{product.category}</span>
                              <h4 className="mini-card-name">{product.name}</h4>
                              <span className="mini-card-price">₹{product.price.toLocaleString("en-IN")}</span>
                            </div>
                            <button
                              onClick={() => onSelectProduct(product)}
                              className="mini-card-action"
                              title="View specs and features"
                            >
                              <ArrowRight size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {msg.alternativeSuggestion && (
                  <div className="chat-alternative-box">
                    <span className="alternative-label">Tip:</span>
                    <p className="alternative-text">{msg.alternativeSuggestion}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="chat-bubble-wrapper ai-wrapper">
            <div className="chat-bubble ai-bubble typing-bubble">
              <div className="bubble-ai-avatar">
                <Sparkles size={12} />
              </div>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && !isLoading && (
        <div className="quick-prompts-container">
          <p className="prompts-title">Try asking Aura:</p>
          <div className="prompts-grid">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickPrompt(p)}
                className="quick-prompt-btn"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          placeholder="Ask for recommendations... (e.g. laptop under ₹15,000)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          className="chat-text-input"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="chat-send-btn"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
