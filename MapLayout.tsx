import React, { useState, useEffect, useRef } from "react";
import { Spot } from "../types";
import { MapPin, Navigation, Compass, Plus, ZoomIn, ZoomOut, Check, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import L from "leaflet";

interface MapLayoutProps {
  spots: Spot[];
  selectedSpot: Spot | null;
  onSelectSpot: (spot: Spot) => void;
  userCoords: { x: number; y: number };
  isPlacingPin: boolean;
  placedPinCoords: { x: number; y: number } | null;
  onPlacePin: (coords: { x: number; y: number }) => void;
}

// Fixed geographical coordinates for predefined locations in Pakistan
const SPOT_COORDS: Record<string, { lat: number; lng: number }> = {
  "spot-1": { lat: 31.5831, lng: 74.3283 }, // Lahore (Delhi Gate / Walled City)
  "spot-2": { lat: 33.7431, lng: 73.0805 }, // Islamabad (Trail 5)
  "spot-3": { lat: 33.6212, lng: 73.0645 }, // Rawalpindi (Kartarpura)
  "spot-4": { lat: 30.2017, lng: 71.4789 }, // Multan (Shah Rukn-e-Alam)
  "spot-5": { lat: 29.9328, lng: 69.9753 }, // Fort Munro (DG Khan)
  "spot-6": { lat: 31.4187, lng: 73.0790 }, // Faisalabad (Clock Tower)
  "spot-7": { lat: 32.4972, lng: 74.5361 }, // Sialkot (Sialkot Fort)
};

// Converts percentage coords {x, y} to geographical {lat, lng} within Punjab & Islamabad
const projectToLatLng = (x: number, y: number, id?: string) => {
  if (id && SPOT_COORDS[id]) {
    return SPOT_COORDS[id];
  }
  // Linear projection from 0-100 to Pakistan bounding box
  const lng = 70.0 + (x / 100) * 4.6;
  const lat = 34.0 - (y / 100) * 4.2;
  return { lat, lng };
};

// Converts geographical {lat, lng} to percentage coords {x, y}
const projectToXY = (lat: number, lng: number) => {
  const x = Math.max(0, Math.min(100, ((lng - 70.0) / 4.6) * 100));
  const y = Math.max(0, Math.min(100, ((34.0 - lat) / 4.2) * 100));
  return { x: Math.round(x), y: Math.round(y) };
};

export default function MapLayout({
  spots,
  selectedSpot,
  onSelectSpot,
  userCoords,
  isPlacingPin,
  placedPinCoords,
  onPlacePin,
}: MapLayoutProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const streetsLayerRef = useRef<L.TileLayer | null>(null);
  const satelliteLayerRef = useRef<L.TileLayer | null>(null);

  const markersRef = useRef<Record<string, L.Marker>>({});
  const placedPinMarkerRef = useRef<L.Marker | null>(null);
  const userLocationMarkerRef = useRef<L.Marker | null>(null);

  const [viewMode, setViewMode] = useState<"streets" | "satellite">("streets");

  // Dynamic CSS stylesheet injector for Leaflet
  useEffect(() => {
    const linkId = "leaflet-style-cdn";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
  }, []);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialCoords = projectToLatLng(userCoords.x, userCoords.y);
    const map = L.map(mapContainerRef.current, {
      center: [initialCoords.lat, initialCoords.lng],
      zoom: 11,
      zoomControl: false,
      attributionControl: true,
    });

    streetsLayerRef.current = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    satelliteLayerRef.current = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, GIS User Community'
    });

    // Default to street layer
    streetsLayerRef.current.addTo(map);
    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Sync View Mode (Satellite vs. Streets)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (viewMode === "satellite") {
      if (streetsLayerRef.current) map.removeLayer(streetsLayerRef.current);
      if (satelliteLayerRef.current) satelliteLayerRef.current.addTo(map);
    } else {
      if (satelliteLayerRef.current) map.removeLayer(satelliteLayerRef.current);
      if (streetsLayerRef.current) streetsLayerRef.current.addTo(map);
    }
  }, [viewMode]);

  // Center on updated user coords
  useEffect(() => {
    if (mapInstanceRef.current) {
      const userLatLng = projectToLatLng(userCoords.x, userCoords.y);
      mapInstanceRef.current.setView([userLatLng.lat, userLatLng.lng], mapInstanceRef.current.getZoom());
    }
  }, [userCoords]);

  // Pan to selected spot
  useEffect(() => {
    if (mapInstanceRef.current && selectedSpot) {
      const coords = projectToLatLng(selectedSpot.coordinates.x, selectedSpot.coordinates.y, selectedSpot.id);
      mapInstanceRef.current.flyTo([coords.lat, coords.lng], 14, {
        animate: true,
        duration: 1.5,
      });
    }
  }, [selectedSpot]);

  // Click on map to place pin
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const onMapClick = (e: L.LeafletMouseEvent) => {
      if (!isPlacingPin) return;
      const { lat, lng } = e.latlng;
      const { x, y } = projectToXY(lat, lng);
      onPlacePin({ x, y });
    };

    map.on("click", onMapClick);
    return () => {
      map.off("click", onMapClick);
    };
  }, [isPlacingPin, onPlacePin]);

  // Sync all markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old spot markers
    Object.keys(markersRef.current).forEach((key) => {
      const m = markersRef.current[key];
      if (m) m.remove();
    });
    markersRef.current = {};

    // Rebuild all spots
    spots.forEach((spot) => {
      const isSelected = selectedSpot?.id === spot.id;
      const coords = projectToLatLng(spot.coordinates.x, spot.coordinates.y, spot.id);

      const customIcon = L.divIcon({
        className: "custom-leaflet-pin",
        html: `
          <div class="relative flex flex-col items-center group">
            ${isSelected ? `<span class="absolute -top-1 w-8 h-8 bg-emerald-500/30 rounded-full animate-ping"></span>` : ""}
            <div class="p-1.5 rounded-full border shadow-lg transition-all duration-300 ${
              isSelected
                ? "bg-emerald-500 border-white text-slate-950 scale-110"
                : "bg-slate-900 border-slate-700 text-emerald-400 hover:border-emerald-400"
            }">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div class="w-1.5 h-1.5 -mt-1 rotate-45 border-r border-b ${
              isSelected ? "bg-emerald-500 border-white" : "bg-slate-900 border-slate-700"
            }"></div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      const marker = L.marker([coords.lat, coords.lng], { icon: customIcon })
        .addTo(map)
        .on("click", () => {
          onSelectSpot(spot);
        });

      // Bind simple tooltip
      marker.bindTooltip(`
        <div class="p-1 text-slate-100">
          <p class="font-bold text-xs">${spot.name}</p>
          <div class="flex justify-between gap-4 mt-0.5 text-[10px] text-slate-400">
            <span>${spot.vibe.split(" ")[0]}</span>
            <span class="text-emerald-400 font-bold">${spot.authenticityScore}% Real</span>
          </div>
        </div>
      `, {
        direction: "top",
        offset: [0, -32],
        className: "custom-tooltip-bg border-none shadow-2xl bg-slate-900/95 text-white rounded-xl py-1 px-2.5"
      });

      markersRef.current[spot.id] = marker;
    });

    // Sync placed pin
    if (placedPinMarkerRef.current) {
      placedPinMarkerRef.current.remove();
      placedPinMarkerRef.current = null;
    }

    if (placedPinCoords) {
      const coords = projectToLatLng(placedPinCoords.x, placedPinCoords.y);
      const placedIcon = L.divIcon({
        className: "custom-leaflet-placed-pin",
        html: `
          <div class="flex flex-col items-center animate-bounce">
            <div class="p-1.5 rounded-full bg-indigo-500 border-2 border-white text-white shadow-xl animate-pulse">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div class="w-1.5 h-1.5 -mt-1 rotate-45 bg-indigo-500 border-r border-b border-white"></div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      placedPinMarkerRef.current = L.marker([coords.lat, coords.lng], { icon: placedIcon }).addTo(map);
    }

    // Sync user location marker
    if (userLocationMarkerRef.current) {
      userLocationMarkerRef.current.remove();
      userLocationMarkerRef.current = null;
    }

    const userLatLng = projectToLatLng(userCoords.x, userCoords.y);
    const userIcon = L.divIcon({
      className: "custom-leaflet-user-pin",
      html: `
        <div class="relative flex items-center justify-center">
          <span class="absolute w-8 h-8 bg-emerald-500/20 rounded-full animate-ping"></span>
          <div class="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-md"></div>
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    userLocationMarkerRef.current = L.marker([userLatLng.lat, userLatLng.lng], { icon: userIcon }).addTo(map);

  }, [spots, selectedSpot, placedPinCoords, userCoords, onSelectSpot]);

  const handleZoom = (direction: "in" | "out") => {
    if (!mapInstanceRef.current) return;
    if (direction === "in") {
      mapInstanceRef.current.zoomIn();
    } else {
      mapInstanceRef.current.zoomOut();
    }
  };

  const realLatLng = projectToLatLng(userCoords.x, userCoords.y);

  return (
    <div className="relative w-full aspect-video md:aspect-[21/9] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl group select-none z-0">
      <style>{`
        .custom-tooltip-bg {
          background-color: rgba(15, 23, 42, 0.95) !important;
          border: 1px solid rgba(51, 65, 85, 0.5) !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5) !important;
          color: #ffffff !important;
        }
        .custom-tooltip-bg::before {
          border-top-color: rgba(15, 23, 42, 0.95) !important;
        }
        .leaflet-container {
          background-color: #020617 !important;
          font-family: inherit !important;
        }
        .leaflet-bar {
          border: none !important;
          box-shadow: none !important;
        }
        .leaflet-control-attribution {
          background: rgba(15, 23, 42, 0.75) !important;
          color: #94a3b8 !important;
          font-family: monospace !important;
          font-size: 8px !important;
          border-radius: 4px;
          border: 1px solid rgba(51, 65, 85, 0.3);
          backdrop-filter: blur(4px);
        }
        .leaflet-control-attribution a {
          color: #38bdf8 !important;
        }
      `}</style>

      {/* Top Map HUD Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex justify-between items-center pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-full flex items-center gap-2 pointer-events-auto shadow-lg">
          <Compass className="w-4 h-4 text-emerald-400 animate-spin-slow" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
            {isPlacingPin ? "Interactive Pin Placement Mode" : "LocalVibe Map Engine v2.0"}
          </span>
        </div>
        
        <div className="flex gap-2 pointer-events-auto">
          {/* Satellite Mode Toggle */}
          <button
            onClick={() => setViewMode(prev => prev === "streets" ? "satellite" : "streets")}
            className="px-3 py-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-mono font-bold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 shadow-lg"
            title="Toggle Satellite View"
            id="btn-toggle-satellite"
          >
            <Globe className="w-3.5 h-3.5" />
            {viewMode === "streets" ? "SATELLITE VIEW" : "STREETS VIEW"}
          </button>

          <button
            onClick={() => handleZoom("in")}
            className="p-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors shadow-lg"
            title="Zoom In"
            id="btn-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleZoom("out")}
            className="p-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors shadow-lg"
            title="Zoom Out"
            id="btn-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Placing Pin Guide Overlay */}
      {isPlacingPin && (
        <div className="absolute bottom-3 left-3 right-3 z-[400] text-center pointer-events-none">
          <div className="inline-block bg-emerald-950/90 backdrop-blur-md border border-emerald-500/30 px-4 py-2 rounded-xl pointer-events-auto shadow-xl max-w-sm">
            <p className="text-xs text-emerald-300 font-medium">
              {!placedPinCoords 
                ? "Click anywhere on the map to drop your hidden gem marker." 
                : "Marker dropped! Fill out the submission form below."}
            </p>
          </div>
        </div>
      )}

      {/* Real Leaflet Map Container */}
      <div 
        ref={mapContainerRef}
        className="w-full h-full min-h-[250px] cursor-crosshair z-0"
        id="local-interactive-map"
      />

      {/* Compass Navigation Card & Coordinates HUD */}
      <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-3 z-[400] shadow-xl">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">My Center</span>
        </div>
        <div className="h-3 w-[1px] bg-slate-800" />
        <div className="text-[10px] text-slate-400 font-mono">
          Lat: <span className="text-slate-200">{realLatLng.lat.toFixed(4)}°</span>, Lng: <span className="text-slate-200">{realLatLng.lng.toFixed(4)}°</span>
        </div>
      </div>
    </div>
  );
}
