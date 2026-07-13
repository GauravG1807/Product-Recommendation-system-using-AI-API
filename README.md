# 🧠 Chitti AI — Product Recommendation System

An AI-powered product recommendation system built with **React + Vite**. Users can browse a catalog of 20 products and chat with an intelligent assistant that recommends the best products based on their preferences, budget, and needs.

> Built as a task submission demonstrating React frontend skills, AI API integration, and clean code architecture.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🛍️ **Product Catalog** | Browse 20 products across 6 categories (Mobile Phones, Electronics, Home & Kitchen, Fitness, Fashion, Books & Gaming) |
| 💬 **AI Chat Assistant** | Ask natural language questions like *"I want a mobile phone under ₹50,000"* and get personalized recommendations |
| 🤖 **Gemini API Integration** | Connects to Google's Gemini AI for intelligent, context-aware product matching |
| 🔌 **Offline Fallback** | Works without an API key using a smart local keyword + budget matching engine |
| 🔍 **Search & Filter** | Search by name/tags, filter by category, and sort by price or rating |
| 📊 **Product Comparison** | Compare up to 3 products side-by-side with full specifications |
| 📋 **Product Details** | View detailed specs, features, and ratings in a modal overlay |
| 🎨 **Premium Dark UI** | Glassmorphism design with neon accents, smooth animations, and responsive layout |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/GauravG1807/Product-Recommendation-system-using-AI-API.git

# 2. Navigate into the project folder
cd Product-Recommendation-system-using-AI-API

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will open at **http://localhost:5173/**

---

## 🔑 Setting Up the AI (Optional)

The app works **out of the box** using the built-in smart fallback recommender (no API key needed).

To enable the full **Gemini AI** experience:

1. Go to [Google AI Studio](https://aistudio.google.com/) and create a free API key
2. Open the app and click the **⚙️ Settings** icon (top-right corner)
3. Paste your API key and click **Save Configuration**
4. The status badge in the header will change from *"Smart Fallback Active"* to *"Gemini AI Connected"*

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx            # Top navigation bar with status indicators
│   ├── Settings.jsx          # API key configuration modal
│   ├── ProductCard.jsx       # Individual product card with AI highlight
│   ├── ProductGrid.jsx       # Catalog grid with search, filter, and sort
│   ├── ChatAssistant.jsx     # Chat interface with quick prompts
│   └── ProductDetails.jsx    # Product details & comparison modals
├── data/
│   └── products.js           # Product catalog (20 items, 6 categories)
├── utils/
│   ├── aiService.js          # Gemini API integration & prompt engineering
│   └── fallbackAi.js         # Local keyword + budget matching engine
├── App.jsx                   # Main app component (state management)
├── App.css                   # Component styles & animations
├── index.css                 # Global theme variables & resets
└── main.jsx                  # App entry point
```

---

## 🧩 How It Works

```
User types a query (e.g. "phone under ₹30,000")
        │
        ▼
┌─────────────────────────┐
│  Is Gemini API key set? │
└──────┬──────────────────┘
       │
  YES  │              NO
       ▼               ▼
┌──────────────┐  ┌──────────────────┐
│  Gemini API  │  │  Local Fallback  │
│  sends query │  │  parses keywords │
│  + catalog   │  │  + budget + tags │
│  to AI model │  │  and scores each │
│              │  │  product locally │
└──────┬───────┘  └────────┬─────────┘
       │                   │
       ▼                   ▼
┌─────────────────────────────────┐
│  Returns top 3 recommendations  │
│  with personalized reasons      │
│  + highlights them in the grid  │
└─────────────────────────────────┘
```

---

## 💡 Example Queries You Can Try

| Query | What Happens |
|---|---|
| *"I want a mobile phone under ₹50,000"* | Returns phones like Zenith Pro Max 5G and Edge X1 Ultra |
| *"Best smartphone under ₹30,000"* | Returns mid-range phones like Pulse Ultra 5G and Vortex Note Pro |
| *"Coffee machine for home"* | Returns the Caffeine Lab E1 espresso machine |
| *"Fitness gear for home gym"* | Returns dumbbells, yoga mat, and related items |
| *"Smart gadgets for my desk"* | Returns keyboard, charging dock, desk lamp, etc. |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI component framework |
| **Vite** | Fast build tool and dev server |
| **Gemini API** | AI-powered natural language recommendations |
| **Lucide React** | Modern SVG icon library |
| **Vanilla CSS** | Custom dark theme with glassmorphism design |

---

## 📝 Evaluation Criteria Mapping

| Criteria | Implementation |
|---|---|
| **React Frontend** | Component-based architecture with 6 modular components, React hooks for state management |
| **AI API Integration** | Direct fetch to Gemini REST API with structured JSON prompts and response parsing |
| **User Input → AI → Filtered Products** | User query is sent to AI (or fallback engine), response is parsed, and the product grid is dynamically filtered to show only recommended items |
| **Clean & Maintainable Code** | Separated concerns (data, services, components), descriptive naming, comments, and consistent patterns |

---

## 📜 License

This project is built for educational and assessment purposes only.
