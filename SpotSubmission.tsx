import React, { useState } from "react";
import { Spot } from "../types";
import { PlusCircle, MapPin, DollarSign, Award, HelpCircle, Check, Map, Compass } from "lucide-react";

interface SpotSubmissionProps {
  onAddSpot: (spot: Omit<Spot, "id" | "rating" | "distance" | "reviews">) => void;
  vibeCategories: string[];
  placedPinCoords: { x: number; y: number } | null;
  isPlacingPin: boolean;
  setIsPlacingPin: (active: boolean) => void;
}

export default function SpotSubmission({
  onAddSpot,
  vibeCategories,
  placedPinCoords,
  isPlacingPin,
  setIsPlacingPin,
}: SpotSubmissionProps) {
  const [name, setName] = useState("");
  const [vibe, setVibe] = useState(vibeCategories[1] || "Cozy Indie Bookstore & Tea Nook");
  const [description, setDescription] = useState("");
  const [locationName, setLocationName] = useState("");
  const [priceRange, setPriceRange] = useState<"$" | "$$" | "$$$">("$$");
  const [authenticityScore, setAuthenticityScore] = useState(95);
  const [authenticityProof, setAuthenticityProof] = useState("");
  const [mustTry, setMustTry] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [successToast, setSuccessToast] = useState(false);

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    setNotes((prev) => [...prev, noteInput.trim()]);
    setNoteInput("");
  };

  const handleRemoveNote = (index: number) => {
    setNotes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !locationName.trim() || !authenticityProof.trim() || !mustTry.trim()) {
      return;
    }

    // Default coordinates if not selected on map
    const finalCoords = placedPinCoords || {
      x: Math.round(15 + Math.random() * 70),
      y: Math.round(15 + Math.random() * 70),
    };

    const tags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (tags.length === 0) {
      tags.push("Local", "Hidden");
    }

    onAddSpot({
      name,
      vibe,
      description,
      locationName,
      coordinates: finalCoords,
      priceRange,
      authenticityScore,
      authenticityProof,
      communityNotes: notes.length > 0 ? notes : [
        "Cash is highly recommended.",
        "Unmarked entryway. Just walk inside.",
        "Family operated, respect the quiet atmosphere."
      ],
      mustTry,
      tags,
      images: [
        "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
      ],
    });

    // Reset Form
    setName("");
    setVibe(vibeCategories[1]);
    setDescription("");
    setLocationName("");
    setPriceRange("$$");
    setAuthenticityScore(95);
    setAuthenticityProof("");
    setMustTry("");
    setTagInput("");
    setNotes([]);
    setIsPlacingPin(false);

    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-6" id="spot-submission-panel">
      <div>
        <h3 className="text-base font-mono uppercase tracking-wider text-slate-200 font-bold flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-emerald-400" />
          Submit a Hidden Local Gem
        </h3>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
          Uncovered a genuinely independent, off-the-radar spot? Share it with the neighborhood community. Our system automatically checks submissions for corporate and sponsored bias before publication.
        </p>
      </div>

      {successToast && (
        <div className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-xs flex items-center gap-2.5 shadow-lg animate-pulse">
          <Check className="w-4 h-4 shrink-0 bg-emerald-500 text-slate-950 rounded-full p-0.5" />
          <span>Report published! Your discovered spot has been logged and pinned on our map.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Spot Name and Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
              Spot Name / Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Vinyl Harmony Cellar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
              id="sub-name"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
              Vibe Classification
            </label>
            <select
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white focus:outline-none focus:border-emerald-500"
              id="sub-vibe"
            >
              {vibeCategories.filter((v) => v !== "All Vibes").map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Location Coordinates Picker (MAP HUD INTEGRATION) */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-1.5">
                <Map className="w-4 h-4 text-emerald-400" />
                Map coordinates
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                Choose the exact pixel point where this tucked away spot is situated.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsPlacingPin(!isPlacingPin)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider border flex items-center gap-1.5 transition-all ${
                isPlacingPin
                  ? "bg-amber-950/40 border-amber-500/30 text-amber-300"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-emerald-500 hover:text-emerald-400"
              }`}
              id="btn-sub-place-pin"
            >
              <Compass className={`w-3.5 h-3.5 ${isPlacingPin ? "animate-spin" : ""}`} />
              <span>{isPlacingPin ? "Awaiting Map Click..." : "Select Position on Map"}</span>
            </button>
          </div>

          <div className="flex gap-4 text-xs font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/40">
            <div>
              X-Coordinate: <span className="text-white font-semibold">{placedPinCoords ? placedPinCoords.x : "Auto-Generated"}</span>
            </div>
            <div>
              Y-Coordinate: <span className="text-white font-semibold">{placedPinCoords ? placedPinCoords.y : "Auto-Generated"}</span>
            </div>
          </div>
        </div>

        {/* Location Address & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
              Location Address / Access Path
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 23 S. Pine St, Alley B1 (Next to Dry Cleaner's)"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
              id="sub-address"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
              Cost Tier
            </label>
            <div className="flex gap-2 h-10">
              {(["$", "$$", "$$$"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setPriceRange(tier)}
                  className={`flex-1 rounded-lg text-xs font-mono font-bold flex items-center justify-center border transition-all ${
                    priceRange === tier
                      ? "bg-emerald-500 border-emerald-400 text-slate-950"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                  id={`btn-cost-tier-${tier}`}
                >
                  <DollarSign className="w-3.5 h-3.5 -mr-0.5" />
                  <span>{tier.length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
            Spot Atmosphere / Description
          </label>
          <textarea
            required
            rows={3}
            placeholder="What makes this place feel authentic? Describe the sounds, light quality, seats, architecture, and who runs it."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-xs p-3 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 resize-none"
            id="sub-desc"
          />
        </div>

        {/* Must Try Special Item */}
        <div>
          <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
            The Must-Try signature item
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Sizzling garlic chive noodles, Lavender pour over cup"
            value={mustTry}
            onChange={(e) => setMustTry(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
            id="sub-must-try"
          />
        </div>

        {/* Authenticity and Proof */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800/50">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-400" />
              Sponsorship-Free Verification
            </h4>
            <div className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/10">
              Score: {authenticityScore}% Real
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Self-Evaluated Score
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="80"
                  max="100"
                  value={authenticityScore}
                  onChange={(e) => setAuthenticityScore(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 rounded-lg h-1.5 appearance-none cursor-pointer"
                  id="sub-score-slider"
                />
                <span className="text-xs font-mono font-bold text-emerald-400 w-8">{authenticityScore}%</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Tags (Comma Separated)
              </label>
              <input
                type="text"
                placeholder="e.g. Quiet, Late-Night, Vinyl, Coffee, Cozy"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                id="sub-tags"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
              Factual Proof of No Sponsored Bias
            </label>
            <textarea
              required
              rows={2}
              placeholder="e.g. Family-owned for 3 generations, cash-only, no Instagram or influencer deals, hidden behind laundry door."
              value={authenticityProof}
              onChange={(e) => setAuthenticityProof(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-xs p-3 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 resize-none"
              id="sub-proof"
            />
          </div>
        </div>

        {/* Access protocols list builder */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-3">
          <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">
            Access Protocols / Community Advice
          </label>
          
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Ask for the second-hand poetry pile under the stairs"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
              id="sub-protocol-input"
            />
            <button
              type="button"
              onClick={handleAddNote}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold uppercase tracking-wider px-3 rounded-lg border border-slate-700"
              id="btn-add-protocol"
            >
              Add
            </button>
          </div>

          {/* Render listed notes */}
          {notes.length > 0 && (
            <div className="space-y-1.5 pt-1.5">
              {notes.map((note, index) => (
                <div key={index} className="flex justify-between items-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800/50 text-xs text-slate-300">
                  <span className="truncate pr-4">&bull; {note}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveNote(index)}
                    className="text-slate-500 hover:text-red-400 font-mono font-bold"
                    id={`btn-remove-note-${index}`}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Action Button */}
        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          id="btn-sub-publish"
        >
          <PlusCircle className="w-4 h-4" />
          Publish Hidden Gem report
        </button>
      </form>
    </div>
  );
}
