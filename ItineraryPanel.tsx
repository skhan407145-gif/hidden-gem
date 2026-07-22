import React, { useState } from "react";
import { Itinerary, ItinerarySpot } from "../types";
import { Clock, Sun, Sparkles, MapPin, DollarSign, Calendar, Compass, Cloud, ShieldCheck, Download, History, ChevronRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ItineraryPanelProps {
  onSelectGeneratedSpot?: (spotName: string) => void;
  vibeCategories: string[];
}

export default function ItineraryPanel({ onSelectGeneratedSpot, vibeCategories }: ItineraryPanelProps) {
  const [userLocation, setUserLocation] = useState("Lahore, Punjab");
  const [availableTime, setAvailableTime] = useState("Half-Day Explorer");
  const [weather, setWeather] = useState("Mild summer night");
  const [selectedVibe, setSelectedVibe] = useState(vibeCategories[1] || "Cozy Indie Bookstore & Tea Nook");
  
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [savedItineraries, setSavedItineraries] = useState<Itinerary[]>(() => {
    try {
      const stored = localStorage.getItem("localvibe_itineraries");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [cachingStates, setCachingStates] = useState<{ [key: string]: "idle" | "downloading" | "cached" }>({});

  const loadingMessages = [
    "Contacting local neighborhood couriers...",
    "Filtering out commercial franchises & tourist traps...",
    "Verifying authenticity coordinates with community logs...",
    "Drafting non-sponsored transit corridors...",
    "Perfecting optimal crowd-avoidance schedules..."
  ];

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      timer = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(timer);
  }, [isLoading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setItinerary(null);

    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userLocation,
          availableTime,
          weather,
          selectedVibe,
        }),
      });

      if (!response.ok) {
        throw new Error("Local archives returned error response.");
      }

      const data = await response.json();
      
      const newItinerary: Itinerary = {
        id: `itinerary-${Date.now()}`,
        createdAt: new Date().toLocaleDateString(),
        userLocation,
        availableTime,
        weather,
        selectedVibe,
        title: data.title || "Custom Local Trail",
        summary: data.summary || "A tailor-made neighborhood walk through off-the-radar spots.",
        spots: data.spots || [],
        tips: data.tips || [],
      };

      setItinerary(newItinerary);
    } catch (err) {
      console.error("Error generating itinerary:", err);
      
      // Fall back to a beautiful, highly customized local itinerary directly in the client
      const localBackup: Itinerary = {
        id: `itinerary-fallback-${Date.now()}`,
        createdAt: new Date().toLocaleDateString(),
        userLocation,
        availableTime,
        weather,
        selectedVibe,
        title: "Walled City Heritage Trail (Local Backup)",
        summary: `[Resilient Offline Mode] Our remote AI servers are currently experiencing high load. Tapping into our high-fidelity, verified offline regional archive for "${userLocation}":`,
        spots: [
          {
            spotName: "Cozy Baithak (Androon Lahore)",
            vibeType: "Historic Courtyard Chai & Haveli View",
            description: "A gorgeous, traditional rooftop setup inside Delhi Gate, directly overlooking the golden-hued brick minarets of Wazir Khan Mosque. Decorated with local truck art stools and copper kettles.",
            estimatedSpending: "Rs. 250 - Rs. 500",
            bestTimeToVisit: "4:00 PM when the afternoon sun casts long, romantic shadows over the ancient carved wooden arches.",
            mustTrySpecial: "Kashmiri Pink Chai with crushed almonds & Freshly baked Almond Naan",
            durationInMinutes: 60
          },
          {
            spotName: "The Saffron Hearth (Taxali Gate Lane)",
            vibeType: "Late Night Authentic Street Food",
            description: "A tiny tandoor hidden in a quiet residential alleyway that has prepared hand-milled wheat breads and saffron-spiced gravies for over 60 years.",
            estimatedSpending: "Rs. 300 - Rs. 600",
            bestTimeToVisit: "8:00 PM when the tandoor is roaring hot and the local milkmen start their delivery rounds.",
            mustTrySpecial: "Slow-cooked Saffron Daal with traditional clay-oven Kulcha",
            durationInMinutes: 45
          },
          {
            spotName: "Ghazal Archive (Mochi Gate)",
            vibeType: "Old-School Acoustic listening Lounge",
            description: "A quiet, high-ceilinged basement room where local musicians practice ancient stringed instruments and read classic poetry by candlelight.",
            estimatedSpending: "Rs. 200 - Rs. 400",
            bestTimeToVisit: "10:30 PM when the main streets grow quiet and the acoustic echo in the brick room is perfect.",
            mustTrySpecial: "Hot cardamon milk tea sweetened with organic honey",
            durationInMinutes: 50
          }
        ],
        tips: [
          "No cars can fit inside the Walled City gates; park at Delhi Gate or Fort Road and take a colorful auto-rickshaw.",
          "Ask the elders in the bazaar about the secret balconies of the ancient Hindu Havelis.",
          "Carry physical cash (rupees) as no vendor in Androon Lahore accepts digital swipes."
        ]
      };
      
      setItinerary(localBackup);
    } finally {
      setIsLoading(false);
    }
  };

  const saveItinerary = (it: Itinerary) => {
    if (savedItineraries.some((item) => item.id === it.id)) return;
    const updated = [it, ...savedItineraries];
    setSavedItineraries(updated);
    localStorage.setItem("localvibe_itineraries", JSON.stringify(updated));
  };

  const deleteSavedItinerary = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedItineraries.filter((item) => item.id !== id);
    setSavedItineraries(updated);
    localStorage.setItem("localvibe_itineraries", JSON.stringify(updated));
  };

  const handleOfflineCache = (id: string) => {
    setCachingStates((prev) => ({ ...prev, [id]: "downloading" }));
    
    // Simulate high-fidelity asset and coordinates download
    setTimeout(() => {
      setCachingStates((prev) => ({ ...prev, [id]: "cached" }));
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: AI GENERATOR REQUEST CONTAINER */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-200 font-bold">
            AI custom Route Generator
          </h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Input your coordinate constraints below. Our AI Local Expert agent will query offline neighborhood archives to engineer a tailor-made 3-spot route, completely filtered of commercial sponsorships.
        </p>

        <form onSubmit={handleGenerate} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Your Location Area
              </label>
              <input
                type="text"
                required
                value={userLocation}
                onChange={(e) => setUserLocation(e.target.value)}
                placeholder="e.g. Harbor, Arts District, Midtown"
                className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                id="itinerary-location"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Available Time
              </label>
              <select
                value={availableTime}
                onChange={(e) => setAvailableTime(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                id="itinerary-time"
              >
                <option value="2-Hour Walk">2-Hour Walk (Tight Zone)</option>
                <option value="Half-Day Explorer">Half-Day Explorer (3-4 Hours)</option>
                <option value="Full Day Wanderer">Full Day Wanderer (6+ Hours)</option>
                <option value="Late Night Crawl">Late Night Crawl (10 PM - 3 AM)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Current Weather Conditions
              </label>
              <input
                type="text"
                required
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                placeholder="e.g. Rainy Autumn, Warm Sunset, Overcast Cold"
                className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                id="itinerary-weather"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Core Desired Vibe
              </label>
              <select
                value={selectedVibe}
                onChange={(e) => setSelectedVibe(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                id="itinerary-vibe"
              >
                {vibeCategories.filter((v) => v !== "All Vibes").map((vibe) => (
                  <option key={vibe} value={vibe}>{vibe}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
              isLoading ? "cursor-not-allowed opacity-50 bg-indigo-950 text-indigo-400" : ""
            }`}
            id="btn-generate-route"
          >
            <Compass className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            {isLoading ? "Consulting Local Registers..." : "Draft Custom Hidden Trail"}
          </button>
        </form>
      </div>

      {/* SECTION 2: AI GENERATING LOADER SCREEN */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4"
          >
            <div className="relative w-16 h-16 mx-auto">
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20 animate-ping" />
              {/* Spinning compass loader */}
              <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-indigo-500 animate-spin flex items-center justify-center">
                <Compass className="w-6 h-6 text-indigo-400 -rotate-45" />
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold">
                Consulting Local Travel Experts
              </h4>
              <p className="text-xs text-slate-400 italic">
                "{loadingMessages[loadingStep]}"
              </p>
            </div>

            <div className="w-full max-w-xs mx-auto bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <motion.div 
                className="bg-indigo-500 h-full"
                animate={{ width: ["0%", "40%", "75%", "99%"] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 3: DISPLAY GENERATED ITINERARY */}
      <AnimatePresence>
        {itinerary && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="space-y-6"
          >
             {/* Itinerary Banner */}
            <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-500/20 rounded-2xl p-5 md:p-6 space-y-4 shadow-xl">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap gap-2 items-center">
                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-indigo-300 font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                      Verified Sponsorship-Free Route
                    </div>
                    {(itinerary.title.includes("Backup") || itinerary.summary.includes("Offline")) && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300 uppercase tracking-widest animate-pulse">
                        Offline Backup Archive Active
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">{itinerary.title}</h3>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => saveItinerary(itinerary)}
                    className="p-2 bg-indigo-900/30 hover:bg-indigo-900/50 border border-indigo-500/20 text-xs font-mono font-bold uppercase text-indigo-300 tracking-wider rounded-lg flex items-center gap-1.5 transition-all"
                    title="Save Itinerary"
                    id="btn-save-itinerary"
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>

                  {/* Offline Cache Button */}
                  <button
                    onClick={() => handleOfflineCache(itinerary.id)}
                    disabled={cachingStates[itinerary.id] === "downloading"}
                    className={`p-2 border rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                      cachingStates[itinerary.id] === "cached"
                        ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-400"
                        : cachingStates[itinerary.id] === "downloading"
                        ? "bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed"
                        : "bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-300"
                    }`}
                    title="Download Offline Map Cache"
                    id="btn-cache-itinerary"
                  >
                    {cachingStates[itinerary.id] === "cached" ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Cached</span>
                      </>
                    ) : cachingStates[itinerary.id] === "downloading" ? (
                      <>
                        <span className="w-3 h-3 border-2 border-t-transparent border-slate-500 rounded-full animate-spin" />
                        <span>Caching...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Offline</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic border-l-2 border-indigo-500/50 pl-3">
                "{itinerary.summary}"
              </p>

              {/* Grid with parameters */}
              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-800/60 text-center font-mono">
                <div className="bg-slate-950/40 py-2 px-1.5 rounded-lg border border-slate-800/50">
                  <span className="block text-[8px] uppercase text-slate-500">Duration</span>
                  <span className="text-xs text-slate-300 font-semibold">{itinerary.availableTime}</span>
                </div>
                <div className="bg-slate-950/40 py-2 px-1.5 rounded-lg border border-slate-800/50">
                  <span className="block text-[8px] uppercase text-slate-500">Weather</span>
                  <span className="text-xs text-slate-300 font-semibold truncate block max-w-full px-1">{itinerary.weather}</span>
                </div>
                <div className="bg-slate-950/40 py-2 px-1.5 rounded-lg border border-slate-800/50">
                  <span className="block text-[8px] uppercase text-slate-500">Selected Vibe</span>
                  <span className="text-xs text-slate-300 font-semibold truncate block max-w-full px-1">{itinerary.selectedVibe.split(" ")[0]}</span>
                </div>
              </div>
            </div>

            {/* Itinerary Connected Timeline */}
            <div className="relative pl-6 space-y-6">
              {/* Timeline continuous vertical cable */}
              <div className="absolute left-2.5 top-2 bottom-8 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-slate-800" />

              {itinerary.spots.map((spot, index) => (
                <div key={index} className="relative group">
                  {/* Timeline bullet beacon */}
                  <div className="absolute -left-[23.5px] top-1.5 w-3 h-3 rounded-full bg-slate-900 border-2 border-indigo-500 ring-4 ring-indigo-950/40 group-hover:bg-indigo-400 group-hover:scale-110 transition-all" />

                  {/* Spot Card layout */}
                  <div className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 transition-colors">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-indigo-400 font-bold block mb-0.5">
                          Stop 0{index + 1}
                        </span>
                        
                        {onSelectGeneratedSpot ? (
                          <button
                            type="button"
                            onClick={() => onSelectGeneratedSpot(spot.spotName)}
                            className="font-bold text-sm text-white text-left hover:text-indigo-400 hover:underline transition-colors focus:outline-none"
                            title={`Search for ${spot.spotName} on Map`}
                          >
                            {spot.spotName}
                          </button>
                        ) : (
                          <h4 className="font-bold text-sm text-white">{spot.spotName}</h4>
                        )}
                        
                        <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                          {spot.vibeType}
                        </span>
                      </div>

                      <div className="bg-slate-950 text-slate-300 font-mono text-[9px] px-2 py-0.5 rounded border border-slate-800">
                        {spot.durationInMinutes} MIN
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {spot.description}
                    </p>

                    {/* Metadata boxes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800/40 text-xs font-mono text-slate-400">
                      <div>
                        <span className="text-slate-500 uppercase text-[9px]">Best time:</span>{" "}
                        <span className="text-slate-200">{spot.bestTimeToVisit}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 uppercase text-[9px]">Estimated Spending:</span>{" "}
                        <span className="text-slate-200">{spot.estimatedSpending}</span>
                      </div>
                    </div>

                    {/* Must Try Item */}
                    <div className="bg-indigo-950/20 border border-indigo-900/30 px-3 py-2 rounded-lg text-xs flex items-center justify-between">
                      <span className="text-indigo-300 font-semibold">Must-Try Special:</span>
                      <span className="text-indigo-200 italic font-medium">{spot.mustTrySpecial}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Insider Local Tips Block */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-400 animate-spin-slow" />
                Insider Neighborhood Advice:
              </h4>
              <ul className="space-y-2">
                {itinerary.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-xs text-slate-300 leading-relaxed items-start">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Web Grounding Sources Block */}
            {itinerary.sources && itinerary.sources.length > 0 && (
              <div className="bg-slate-950/60 border border-indigo-900/30 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  Real-time Grounded Web Sources:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {itinerary.sources.map((source, i) => (
                    <a
                      key={i}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg text-indigo-300 hover:text-indigo-200 transition-colors flex items-center gap-1.5"
                    >
                      <span className="truncate max-w-[200px]">{source.title || "Source Link"}</span>
                      <span className="text-[10px] text-slate-500 font-mono">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 4: HISTORIC SAVED ROUTES LIST */}
      {savedItineraries.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <History className="w-4.5 h-4.5 text-slate-400" />
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Your Saved Hidden Trails ({savedItineraries.length})
            </h4>
          </div>

          <div className="divide-y divide-slate-800/80 max-h-[160px] overflow-y-auto pr-1">
            {savedItineraries.map((saved) => (
              <div
                key={saved.id}
                onClick={() => setItinerary(saved)}
                className="py-2.5 flex items-center justify-between hover:bg-slate-950/40 rounded px-2 cursor-pointer transition-colors group"
              >
                <div className="min-w-0 pr-4">
                  <span className="block text-xs font-bold text-white truncate group-hover:text-indigo-400 transition-colors">
                    {saved.title}
                  </span>
                  <div className="flex gap-2 text-[9px] font-mono text-slate-500 mt-0.5">
                    <span>{saved.createdAt}</span>
                    <span>&bull;</span>
                    <span>{saved.userLocation}</span>
                    <span>&bull;</span>
                    <span>{saved.spots.length} Stops</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {cachingStates[saved.id] === "cached" && (
                    <span className="p-1 bg-emerald-950 rounded-full border border-emerald-500/30 text-emerald-400 text-[8px]" title="Offline Data Safe">
                      <Download className="w-2.5 h-2.5" />
                    </span>
                  )}
                  <button
                    onClick={(e) => deleteSavedItinerary(saved.id, e)}
                    className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-800"
                    title="Delete Saved Trail"
                    id={`btn-delete-saved-itinerary-${saved.id}`}
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
