import React from "react";
import { Brain, Settings, Sparkles, CheckCircle, AlertTriangle } from "lucide-react";

export default function Header({ apiKey, onOpenSettings, recommendedCount }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="logo-container">
          <Brain className="logo-icon" />
          <Sparkles className="logo-sparkle" />
        </div>
        <div>
          <h1>Aura AI</h1>
          <p className="subtitle">Product Recommendation Engine</p>
        </div>
      </div>

      <div className="header-actions">
        {recommendedCount > 0 && (
          <div className="recommendation-badge animate-pulse">
            <Sparkles size={14} />
            <span>{recommendedCount} Recommended</span>
          </div>
        )}
        
        <div className={`status-pill ${apiKey ? "status-connected" : "status-fallback"}`}>
          {apiKey ? (
            <>
              <CheckCircle size={14} />
              <span>Gemini AI Connected</span>
            </>
          ) : (
            <>
              <AlertTriangle size={14} />
              <span>Smart Fallback Active</span>
            </>
          )}
        </div>

        <button 
          onClick={onOpenSettings} 
          className="icon-button settings-trigger"
          title="Configure API Settings"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
