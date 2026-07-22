import React, { useState } from "react";
import { Spot, Review } from "../types";
import { Star, MapPin, DollarSign, Award, ShieldAlert, Share2, CornerDownRight, CheckCircle, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SpotCardProps {
  spot: Spot;
  onAddReview: (spotId: string, review: Omit<Review, "id" | "date">) => void;
  onClose?: () => void;
}

export default function SpotCard({ spot, onAddReview, onClose }: SpotCardProps) {
  const [newComment, setNewComment] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [isLocalGuide, setIsLocalGuide] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [activeImage, setActiveImage] = useState(spot.images[0] || "");

  // Reset active image when spot changes
  React.useEffect(() => {
    setActiveImage(spot.images[0] || "");
  }, [spot]);

  const handleShare = () => {
    const fakeUrl = `${window.location.origin}/spot/${spot.id}`;
    navigator.clipboard.writeText(fakeUrl).then(() => {
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    onAddReview(spot.id, {
      author: newAuthor,
      comment: newComment,
      rating: newRating,
      isLocalGuide: isLocalGuide,
    });

    // Reset fields
    setNewAuthor("");
    setNewComment("");
    setNewRating(5);
    setIsLocalGuide(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl" id={`spot-card-${spot.id}`}>
      {/* Spot Images Carousel */}
      <div className="relative h-48 md:h-64 bg-slate-950 overflow-hidden group">
        <img
          src={activeImage}
          alt={spot.name}
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        {/* Toggle images */}
        {spot.images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex gap-1.5 z-10">
            {spot.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeImage === img ? "bg-emerald-400 w-4" : "bg-slate-500 hover:bg-slate-300"
                }`}
                title={`View image ${i + 1}`}
                id={`btn-carousel-img-${i}`}
              />
            ))}
          </div>
        )}

        {/* Action Header Button: Close */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 border border-slate-700/50 p-2 rounded-full text-slate-400 hover:text-white transition-colors z-10"
            title="Close Panel"
            id="btn-close-spot-card"
          >
            &times;
          </button>
        )}

        {/* Share Button & Overlay Toast */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
          <button
            onClick={handleShare}
            className="bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 border border-slate-700/50 p-2 rounded-full text-slate-300 hover:text-white transition-all flex items-center justify-center"
            title="Share Spot Link"
            id="btn-share-spot"
          >
            <Share2 className="w-4 h-4" />
          </button>
          
          <AnimatePresence>
            {shareToast && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-emerald-500 text-slate-950 font-mono text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider shadow-lg"
              >
                Link Copied!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="p-5 md:p-6 space-y-6">
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {spot.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase font-mono tracking-wider font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-baseline justify-between">
            <span>{spot.name}</span>
            <span className="text-sm font-normal text-emerald-400 font-mono flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
              {spot.rating.toFixed(1)}
            </span>
          </h2>

          <p className="text-xs text-slate-400 font-mono mt-1.5 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>{spot.locationName}</span>
          </p>

          <p className="text-slate-300 text-sm mt-3.5 leading-relaxed">
            {spot.description}
          </p>
        </div>

        {/* Must-Try Section */}
        <div className="bg-amber-950/20 border border-amber-900/30 p-4 rounded-xl flex items-start gap-3">
          <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">Must-Try Local Special</h4>
            <p className="text-sm text-amber-100 font-semibold mt-1">{spot.mustTry}</p>
          </div>
        </div>

        {/* AUTHENTICITY VERIFIER WIDGET */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800/60">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-slate-200 font-bold">
                Authenticity Score
              </span>
            </div>
            
            <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-emerald-300 font-mono font-bold uppercase">
                96% Local Bias Verified
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Circular Gauge */}
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500"
                  strokeDasharray={`${spot.authenticityScore}, 100`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <span className="text-lg font-bold text-white font-mono">{spot.authenticityScore}%</span>
                <span className="text-[7px] text-slate-500 font-mono uppercase tracking-wider">Real</span>
              </div>
            </div>

            <div className="space-y-1.5 text-center sm:text-left">
              <h5 className="text-xs font-semibold text-slate-300">Authenticity Verification Note:</h5>
              <p className="text-xs text-slate-400 leading-relaxed italic">
                "{spot.authenticityProof}"
              </p>
            </div>
          </div>

          {/* Verified Community Insights */}
          <div className="space-y-2 pt-2 border-t border-slate-800/40">
            <h6 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">
              Community Access Protocols:
            </h6>
            <ul className="space-y-1.5">
              {spot.communityNotes.map((note, i) => (
                <li key={i} className="flex gap-2 text-xs text-slate-300 leading-relaxed align-top">
                  <CornerDownRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Community Reviews Section */}
        <div className="space-y-5">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-bold pb-2 border-b border-slate-800">
            Community Logbooks ({spot.reviews.length})
          </h3>

          {/* Reviews List */}
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
            {spot.reviews.map((rev) => (
              <div key={rev.id} className="bg-slate-950 border border-slate-800/60 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-xs text-slate-200">{rev.author}</span>
                      {rev.isLocalGuide && (
                        <span className="bg-emerald-950 text-emerald-400 text-[8px] px-1.5 py-0.5 rounded-full font-mono uppercase font-bold flex items-center gap-0.5 border border-emerald-500/20">
                          <CheckCircle className="w-2 h-2 fill-emerald-400 text-emerald-950" />
                          Local Guide
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{rev.date}</span>
                  </div>

                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < rev.rating
                            ? "fill-emerald-400 text-emerald-400"
                            : "text-slate-800 fill-slate-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}

            {spot.reviews.length === 0 && (
              <p className="text-xs text-slate-500 italic text-center py-4">No community reviews logged yet. Be the first to add your report!</p>
            )}
          </div>

          {/* Add Review Form */}
          <form onSubmit={handleReviewSubmit} className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-xl space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
              Add Your Local Report
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                  Your Handle / Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NeonWanderer"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                  id="review-author"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                  Authenticity Rating
                </label>
                <div className="flex items-center gap-1.5 h-8">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const stars = i + 1;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setNewRating(stars)}
                        className="focus:outline-none"
                        title={`Rate ${stars} stars`}
                        id={`btn-rate-star-${stars}`}
                      >
                        <Star
                          className={`w-5 h-5 transition-colors ${
                            stars <= newRating
                              ? "fill-emerald-400 text-emerald-400"
                              : "text-slate-700 hover:text-slate-500"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="review-is-local"
                checked={isLocalGuide}
                onChange={(e) => setIsLocalGuide(e.target.checked)}
                className="rounded border-slate-800 bg-slate-900 text-emerald-500 focus:ring-0 w-3.5 h-3.5"
              />
              <label htmlFor="review-is-local" className="text-[10px] uppercase font-mono tracking-wider text-slate-400 cursor-pointer select-none">
                I am a verified neighborhood resident (Local Guide)
              </label>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1 font-semibold">
                Your Report / Comment
              </label>
              <textarea
                required
                rows={3}
                placeholder="Log details of your visit. Tell us about the access path, the atmosphere, or payment parameters."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs p-3 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 resize-none"
                id="review-comment"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              id="btn-submit-review"
            >
              <Send className="w-3.5 h-3.5" />
              File Local Report
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
