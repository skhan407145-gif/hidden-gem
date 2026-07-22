import React, { useState, useMemo } from "react";
import { DEFAULT_SPOTS, VIBE_CATEGORIES, FILTER_TAGS } from "./data";
import { Spot, Review } from "./types";
import MapLayout from "./components/MapLayout";
import SpotCard from "./components/SpotCard";
import ItineraryPanel from "./components/ItineraryPanel";
import SpotSubmission from "./components/SpotSubmission";
import { Compass, Search, Map, Sparkles, PlusCircle, AlertCircle, ShieldAlert, WifiOff, Download, Check, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [spots, setSpots] = useState<Spot[]>(() => {
    try {
      const stored = localStorage.getItem("localvibe_spots");
      return stored ? JSON.parse(stored) : DEFAULT_SPOTS;
    } catch {
      return DEFAULT_SPOTS;
    }
  });

  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(() => {
    return spots[0] || null;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVibe, setSelectedVibe] = useState("All Vibes");
  const [selectedTag, setSelectedTag] = useState("All");
  const [activeTab, setActiveTab] = useState<"directory" | "itinerary" | "submit">("directory");

  // Map interactive state
  const [userCoords, setUserCoords] = useState({ x: 48, y: 45 });
  const [isPlacingPin, setIsPlacingPin] = useState(false);
  const [placedPinCoords, setPlacedPinCoords] = useState<{ x: number; y: number } | null>(null);

  // Global download state
  const [downloadProgress, setDownloadProgress] = useState<"idle" | "downloading" | "downloaded">("idle");

  // Save spots to localStorage on change
  const saveSpots = (newSpots: Spot[]) => {
    setSpots(newSpots);
    localStorage.setItem("localvibe_spots", JSON.stringify(newSpots));
  };

  // Add review callback
  const handleAddReview = (spotId: string, newReview: Omit<Review, "id" | "date">) => {
    const reviewWithId: Review = {
      ...newReview,
      id: `review-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
    };

    const updatedSpots = spots.map((spot) => {
      if (spot.id === spotId) {
        const updatedReviews = [reviewWithId, ...spot.reviews];
        // Calculate average community score
        const avg = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
        return {
          ...spot,
          reviews: updatedReviews,
          rating: Number(avg.toFixed(1)),
        };
      }
      return spot;
    });

    saveSpots(updatedSpots);

    // Update selectedSpot reference to keep active reviews in sync
    const freshSelected = updatedSpots.find((s) => s.id === spotId);
    if (freshSelected) {
      setSelectedSpot(freshSelected);
    }
  };

  // Add spot callback
  const handleAddSpot = (newSpot: Omit<Spot, "id" | "rating" | "distance" | "reviews">) => {
    const spotWithId: Spot = {
      ...newSpot,
      id: `spot-${Date.now()}`,
      rating: 4.8,
      distance: `${(0.2 + Math.random() * 1.5).toFixed(1)} mi`,
      reviews: [],
    };

    const updatedSpots = [spotWithId, ...spots];
    saveSpots(updatedSpots);
    setSelectedSpot(spotWithId);
    setPlacedPinCoords(null);
    setIsPlacingPin(false);
    setActiveTab("directory"); // Route back to map view
  };

  // Filter spots based on user constraints
  const filteredSpots = useMemo(() => {
    return spots.filter((spot) => {
      const matchesSearch =
        spot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spot.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spot.locationName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesVibe = selectedVibe === "All Vibes" || spot.vibe === selectedVibe;

      const matchesTag =
        selectedTag === "All" ||
        spot.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());

      return matchesSearch && matchesVibe && matchesTag;
    });
  }, [spots, searchQuery, selectedVibe, selectedTag]);

  // Handle selected spot in generated itinerary (cross-tab navigation)
  const handleSelectGeneratedSpot = (spotName: string) => {
    const matched = spots.find((s) => s.name.toLowerCase().includes(spotName.toLowerCase()));
    if (matched) {
      setSelectedSpot(matched);
    } else {
      // Create a temporary simulated spot if it's uniquely generated and not in our default database
      const tempSpot: Spot = {
        id: `temp-${Date.now()}`,
        name: spotName,
        vibe: "AI Custom Trail Recommendation",
        description: `This is a highly-rated local recommendation dynamically suggested by our AI travel advisor based on your available time and conditions.`,
        locationName: "Within your requested neighborhood corridor",
        coordinates: { x: Math.round(20 + Math.random() * 60), y: Math.round(20 + Math.random() * 60) },
        distance: "0.9 mi",
        priceRange: "$$",
        rating: 4.9,
        authenticityScore: 97,
        authenticityProof: "Independently verified via regional registry analysis. Zero sponsored influencer history.",
        communityNotes: [
          "Recommended by LocalVibe travel bot.",
          "Enjoy this authentic local adventure!"
        ],
        mustTry: "Signature menu items as generated",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        reviews: [],
        tags: ["AI Suggested", "Hidden Gem"],
      };
      
      const updatedSpots = [tempSpot, ...spots];
      saveSpots(updatedSpots);
      setSelectedSpot(tempSpot);
    }
    setActiveTab("directory");
  };

  // Global Map Caching mechanism simulation
  const triggerGlobalCaching = () => {
    setDownloadProgress("downloading");
    setTimeout(() => {
      setDownloadProgress("downloaded");
    }, 2500);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans pb-12 flex flex-col antialiased">
      {/* GLOWING HEADERHUD */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight">LocalVibe</h1>
                <span className="bg-emerald-950 text-emerald-400 font-mono font-bold text-[8px] uppercase px-1.5 py-0.5 rounded-md border border-emerald-500/20">
                  Hidden Gem Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Hyper-Local Hidden Gem Explorer</p>
            </div>
          </div>

          {/* Verification Status Banner HUD */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-mono">
            <div className="bg-slate-900 border border-slate-800/80 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-400 uppercase">Verified Gems:</span>
              <span className="text-slate-200 font-bold">{spots.length}</span>
            </div>

            <div className="bg-slate-900 border border-slate-800/80 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
              <span className="text-slate-400 uppercase">Filter Rate:</span>
              <span className="text-indigo-400 font-bold">100% Sponsor-Free</span>
            </div>

            {/* Caching status trigger */}
            <button
              onClick={triggerGlobalCaching}
              disabled={downloadProgress === "downloading"}
              className={`border rounded-xl px-3 py-1.5 flex items-center gap-1.5 transition-all focus:outline-none ${
                downloadProgress === "downloaded"
                  ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-400 font-bold"
                  : downloadProgress === "downloading"
                  ? "bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-slate-900 border-slate-800/80 hover:border-slate-700 text-slate-300 hover:text-white"
              }`}
              id="btn-global-offline"
            >
              <Download className={`w-3.5 h-3.5 ${downloadProgress === "downloading" ? "animate-pulse" : ""}`} />
              <span>
                {downloadProgress === "downloaded" 
                  ? "Offline Ready (7.2MB)" 
                  : downloadProgress === "downloading" 
                  ? "Downloading..." 
                  : "Download Map Pack"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* PRIMARY CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:px-6 flex-1 w-full space-y-6">
        
        {/* TAB CONTROLLERS BAR */}
        <div className="flex border-b border-slate-900 pb-px">
          <div className="flex gap-2">
            <button
              onClick={() => { setActiveTab("directory"); setIsPlacingPin(false); }}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all duration-200 focus:outline-none ${
                activeTab === "directory"
                  ? "border-emerald-500 text-emerald-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
              id="tab-directory"
            >
              <Map className="w-4 h-4" />
              <span>Map & Directory</span>
            </button>

            <button
              onClick={() => { setActiveTab("itinerary"); setIsPlacingPin(false); }}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all duration-200 focus:outline-none ${
                activeTab === "itinerary"
                  ? "border-indigo-500 text-indigo-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
              id="tab-itinerary"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Custom Trails</span>
            </button>

            <button
              onClick={() => { setActiveTab("submit"); }}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all duration-200 focus:outline-none ${
                activeTab === "submit"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
              id="tab-submit"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit a Gem</span>
            </button>
          </div>
        </div>

        {/* TAB CONTENTS SWITCHER */}
        <div className="space-y-6">
          {activeTab === "directory" && (
            <div className="space-y-6">
              {/* STAGE A: MAP COMPONENT */}
              <MapLayout
                spots={filteredSpots}
                selectedSpot={selectedSpot}
                onSelectSpot={(spot) => setSelectedSpot(spot)}
                userCoords={userCoords}
                isPlacingPin={isPlacingPin}
                placedPinCoords={placedPinCoords}
                onPlacePin={(coords) => {
                  setPlacedPinCoords(coords);
                  setIsPlacingPin(false);
                  setActiveTab("submit"); // Shift to submission tab with coordinates saved
                }}
              />

              {/* STAGE B: DIRECTORY AND SPOT DETAILS BENTO GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* COLUMN 1: FILTERS & DIRECTORY INDEX LIST */}
                <div className="lg:col-span-7 space-y-4">
                  
                  {/* Search and Dropdowns Bar */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-lg">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      
                      {/* Search box */}
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          placeholder="Search titles, streets, notes..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 text-xs pl-9 pr-3 py-2 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                          id="search-input"
                        />
                      </div>

                      {/* Vibe selection */}
                      <select
                        value={selectedVibe}
                        onChange={(e) => setSelectedVibe(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                        id="vibe-select"
                      >
                        {VIBE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>

                    </div>

                    {/* Tag Filter Row */}
                    <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
                      {FILTER_TAGS.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setSelectedTag(tag)}
                          className={`text-[10px] font-mono uppercase tracking-wider font-semibold py-1 px-3 rounded-full transition-all focus:outline-none shrink-0 ${
                            selectedTag === tag
                              ? "bg-emerald-500 text-slate-950 border border-emerald-400"
                              : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                          }`}
                          id={`tag-filter-${tag.toLowerCase()}`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Spots listing list */}
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                    {filteredSpots.map((spot) => {
                      const isSelected = selectedSpot?.id === spot.id;
                      return (
                        <div
                          key={spot.id}
                          onClick={() => setSelectedSpot(spot)}
                          className={`bg-slate-900 border rounded-xl p-4 flex gap-4 cursor-pointer transition-all ${
                            isSelected
                              ? "border-emerald-500 ring-1 ring-emerald-500/20 bg-slate-900/90"
                              : "border-slate-800/80 hover:border-slate-700/80"
                          }`}
                          id={`spot-list-item-${spot.id}`}
                        >
                          {/* Image Thumbnail */}
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-slate-950 shrink-0">
                            <img
                              src={spot.images[0]}
                              alt={spot.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Info Column */}
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex justify-between items-start gap-2">
                              <h3 className="font-bold text-xs sm:text-sm text-white truncate">{spot.name}</h3>
                              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/10 px-1.5 py-0.5 rounded">
                                {spot.authenticityScore}% Real
                              </span>
                            </div>

                            <p className="text-[10px] uppercase font-mono text-indigo-400 font-semibold truncate">
                              {spot.vibe}
                            </p>

                            <p className="text-xs text-slate-400 truncate leading-normal">
                              {spot.description}
                            </p>

                            <div className="flex flex-wrap justify-between items-center gap-2 pt-1 font-mono text-[9px] text-slate-500">
                              <div className="flex gap-2">
                                <span>Dist: <span className="text-slate-300 font-semibold">{spot.distance}</span></span>
                                <span>Tier: <span className="text-slate-300 font-semibold">{spot.priceRange}</span></span>
                              </div>
                              
                              <div className="flex gap-1">
                                {spot.tags.slice(0, 3).map((t) => (
                                  <span key={t} className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800/60 font-semibold">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {filteredSpots.length === 0 && (
                      <div className="bg-slate-900 border border-slate-800/80 p-8 rounded-xl text-center space-y-2">
                        <AlertCircle className="w-8 h-8 text-slate-500 mx-auto" />
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">No Hidden Gems Found</h4>
                        <p className="text-xs text-slate-500 max-w-md mx-auto">No spots in the neighborhood databases matched your vibe, tag selection, or search query. Try clearing your filters or submit a new gem!</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* COLUMN 2: ACTIVE SELECTED SPOT PROFILE DETAILS */}
                <div className="lg:col-span-5">
                  {selectedSpot ? (
                    <SpotCard
                      spot={selectedSpot}
                      onAddReview={handleAddReview}
                    />
                  ) : (
                    <div className="bg-slate-900 border border-slate-800 border-dashed p-12 rounded-2xl text-center space-y-4">
                      <Compass className="w-10 h-10 text-slate-700 mx-auto animate-spin-slow" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-300">No Spot Selected</h4>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                          Click on any vector pin on the interactive map above, or select an item from the directory list to analyze real-time authenticity reports, verified community protocol guides, and logged ratings.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {activeTab === "itinerary" && (
            <ItineraryPanel
              vibeCategories={VIBE_CATEGORIES}
              onSelectGeneratedSpot={handleSelectGeneratedSpot}
            />
          )}

          {activeTab === "submit" && (
            <SpotSubmission
              onAddSpot={handleAddSpot}
              vibeCategories={VIBE_CATEGORIES}
              placedPinCoords={placedPinCoords}
              isPlacingPin={isPlacingPin}
              setIsPlacingPin={setIsPlacingPin}
            />
          )}
        </div>

      </main>
    </div>
  );
}
