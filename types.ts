export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  isLocalGuide: boolean;
}

export interface Spot {
  id: string;
  name: string;
  vibe: string;
  description: string;
  locationName: string;
  coordinates: { x: number; y: number }; // 0 to 100 representing percentage coordinates on our interactive map canvas
  distance: string; // e.g., "0.4 mi"
  priceRange: "$" | "$$" | "$$$";
  rating: number; // overall community score e.g. 4.8
  authenticityScore: number; // e.g. 96
  authenticityProof: string; // e.g. "Family-owned for 40 years, cash-only, zero social media sponsored deals."
  communityNotes: string[];
  mustTry: string;
  images: string[];
  reviews: Review[];
  tags: string[];
  submittedBy?: string;
}

export interface ItinerarySpot {
  spotName: string;
  vibeType: string;
  description: string;
  estimatedSpending: string;
  bestTimeToVisit: string;
  mustTrySpecial: string;
  durationInMinutes: number;
}

export interface Itinerary {
  id: string;
  createdAt: string;
  userLocation: string;
  availableTime: string;
  weather: string;
  selectedVibe: string;
  title: string;
  spots: ItinerarySpot[];
  summary: string;
  tips: string[];
  sources?: { title: string; uri: string }[];
}
