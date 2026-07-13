import React, { useState } from "react";
import { X, Eye, EyeOff, Key, Info, ExternalLink } from "lucide-react";

export default function Settings({ isOpen, onClose, apiKey, model, onSave }) {
  const [tempKey, setTempKey] = useState(apiKey || "");
  const [tempModel, setTempModel] = useState(model || "gemini-1.5-flash");
  const [showKey, setShowKey] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ apiKey: tempKey.trim(), model: tempModel });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content settings-modal animate-scale-in">
        <div className="modal-header">
          <div className="title-area">
            <Key className="header-icon" size={18} />
            <h2>API Settings</h2>
          </div>
          <button onClick={onClose} className="close-button">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="settings-form">
          <div className="info-box">
            <Info size={16} className="info-icon" />
            <p>
              This application uses client-side API requests to Google Gemini. 
              Your key is saved locally in your browser (localStorage) and is never sent to any third-party servers.
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="apiKeyInput">Gemini API Key</label>
            <div className="input-password-wrapper">
              <input
                id="apiKeyInput"
                type={showKey ? "text" : "password"}
                placeholder="AIzaSy..."
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                className="text-input"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="password-toggle"
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <span className="helper-text">
              Don't have a key? Get one for free at{" "}
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="external-link"
              >
                Google AI Studio <ExternalLink size={10} />
              </a>
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="modelSelect">AI Model</label>
            <select
              id="modelSelect"
              value={tempModel}
              onChange={(e) => setTempModel(e.target.value)}
              className="select-input"
            >
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Recommended - Fast)</option>
              <option value="gemini-2.0-flash-exp">Gemini 2.0 Flash (Experimental)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Powerful - Slower)</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
