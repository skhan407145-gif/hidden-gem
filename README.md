# 🇵🇰 LocalVibe — Hyper-Local Pakistani Travel & Culture Engine

LocalVibe is a premium, full-stack travel planner and interactive mapping application designed specifically to uncover authentic, non-commercial cultural gems, tea stalls, rustic tandoors, rooftop havelis, and historic monuments across Pakistan—especially in Punjab and Islamabad (Lahore, Islamabad, Rawalpindi, Multan, Faisalabad, Sialkot, Dera Ghazi Khan, and more).

Unlike generic AI travel apps that hallucinate places or promote overpriced westernized tourist traps, LocalVibe leverages **real-time Google Search Grounding** to suggest real-life, verified locations with authentic addresses, signature local dishes, and realistic Pakistani Rupee spending guidelines.

---

## ✨ Key Features

- 🤖 **Search-Grounded AI Itineraries**: Powered by the modern `@google/genai` SDK and `gemini-3.5-flash` with Google Search tool grounding. Every spot is a real-life, existing location looked up on the live web.
- 🔗 **Grounded Web Sources**: Displays the precise real-time sources used by Gemini so users can click directly to TripAdvisor, local blogs, or Google Maps to verify operating hours and reviews.
- 🗺️ **Interactive Leaflet & OSM Map**: A fully functional mapping interface featuring dynamic custom pins, beautiful responsive tooltips, and a **Satellite View toggle** (via ESRI World Imagery) alongside the standard streets vector layout.
- 🛡️ **Resilient Rate-Limit & Offline Backup Engine**: Taps into a dynamic, highly detailed local cultural backup database if remote API quotas are exhausted, ensuring uninterrupted offline usability.
- 🎛️ **Granular Culture Filtering**: Plan around specific parameters:
  - **Available Time**: *Quick Chai Stop*, *Half-Day Explorer*, *Full-Day Immersion*
  - **Vibe Type**: *Lively & Bustling*, *Cozy & Intimate*, *Historic & Vintage*, *Quiet & Peaceful*
  - **Weather Adaptation**: Custom suggestions for *Clear*, *Rainy*, *Hot*, or *Breezy* days.
- 📍 **Community Spot Pinning**: Interactively click anywhere on the map to drop custom markers, record personal local treasures, and contribute to the community board.

---

## 🛠️ Technology Stack

- **Frontend**: [React 18](https://react.dev/), [Vite](https://vite.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion / Motion](https://motion.dev/) (`motion/react`)
- **Maps Engine**: [Leaflet.js](https://leafletjs.com/) with OpenStreetMap & Esri GIS Tile Layers
- **Backend Server**: [Express.js](https://expressjs.com/) configured with native ESM compile pipelines and esbuild bundling
- **AI Engine**: Official [Google Gen AI SDK](https://github.com/google/generative-ai-js) (`@google/genai`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- A Gemini API Key from Google AI Studio

### Installation

1. Install package dependencies:
   ```bash
   npm install
   ```

2. Set up your environment variables. Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

3. Start the development server (Express backend + Vite middleware frontend):
   ```bash
   npm run dev
   ```
   *The application will boot up at `http://localhost:3000`.*

### Building for Production

Compile and bundle both the client SPA and the Express backend using our production build pipeline:
```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
├── server.ts                 # Full-stack Express server with Vite & Gemini API integration
├── src/
│   ├── App.tsx               # Main application layout, state coordinator, and sidebar
│   ├── main.tsx              # React entry point
│   ├── types.ts              # Global TypeScript interfaces (Spot, Itinerary, etc.)
│   ├── data.ts               # Static Pakistan regional data, guides, and offline backups
│   ├── index.css             # Tailwind imports and global map container overrides
│   └── components/
│       ├── MapLayout.tsx      # Leaflet map container (Streets vs Satellite views & custom pins)
│       ├── ItineraryPanel.tsx # Interactive travel plan visualizer & web source grounded links
│       ├── SpotCard.tsx       # Visually striking display cards for local spots
│       └── SpotSubmission.tsx # Interactive form for submitting new local spots
├── metadata.json             # Applet descriptor & major capabilities
└── package.json              # Custom build/dev scripts and dependencies
```

---

## 🛡️ Culture Code & Guidelines

LocalVibe advocates for **Sponsorship-Free, Authentic travel**. We prioritize:
1. **Independent Businesses**: Supporting local families, street vendors, and multi-generational teashops.
2. **Zero Commercial Bias**: Recommendations are driven purely by cultural richness and local prestige rather than corporate sponsorships.
3. **Precise Financial Expectation**: Up-to-date regional price ranges in Pakistani Rupees (PKR) to empower fair trade and prevent price gouging.
