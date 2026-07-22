import { Spot } from "./types";

export const DEFAULT_SPOTS: Spot[] = [
  {
    id: "spot-1",
    name: "Cozy Baithak (Androon Lahore)",
    vibe: "Historic Courtyard Chai & Haveli View",
    description: "A traditional rooftop baithak housed in a restored 18th-century Haveli's courtyard, directly overlooking the magnificent brick minarets of the Wazir Khan Mosque. Decorated with local truck art stools, antique copper kettles, and soft hand-woven rugs. True Lahori hospitality in a peaceful, hidden corner of the bustling walled city.",
    locationName: "Inside Delhi Gate, Walled City, Lahore, Punjab",
    coordinates: { x: 45, y: 35 },
    distance: "0.2 mi",
    priceRange: "$",
    rating: 4.9,
    authenticityScore: 98,
    authenticityProof: "Independently restored family Haveli. Completely cash-only, zero social media sponsored tie-ups, and they brew tea on traditional slow-burning coals using fresh organic buffalo milk from the local dairy market.",
    communityNotes: [
      "No car access; take a traditional colorful auto-rickshaw to Delhi Gate and walk the historic street lanes.",
      "Ask Baba Bashir about the underground passage secrets of the old Haveli walls.",
      "The rooftop is quietest during afternoon prayers when sunset light turns the brickwork deeply gold."
    ],
    mustTry: "Kashmiri Pink Chai with crushed almonds & Freshly baked Clay-Oven Almond Naan",
    images: [
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Chai", "Historic", "Rooftop", "Cozy", "Lahore", "Outdoor"],
    reviews: [
      {
        id: "r1-1",
        author: "Zainab Malik",
        rating: 5,
        comment: "This is the real heart of Lahore. Sipping pink chai while watching the pigeons circle the domes of Wazir Khan Mosque at sunset is purely spiritual. Exceptional hospitality.",
        date: "2026-07-10",
        isLocalGuide: true
      },
      {
        id: "r1-2",
        author: "Hamza Sheikh",
        rating: 5,
        comment: "Absolutely breathtaking. No fancy cafe can match the pure vibe of this Androon Lahore courtyard. Baba Bashir is incredibly warm.",
        date: "2026-07-18",
        isLocalGuide: false
      }
    ]
  },
  {
    id: "spot-2",
    name: "The Forest Edge (Margalla)",
    vibe: "Scenic Rooftop Sunset with Margalla Breezes",
    description: "An off-the-radar rustic open-air wooden platform nestled directly under the wild oak canopy of the Margalla Hills. Far away from the commercial noise of the F-6 and F-7 sectors, this sanctuary offers crisp mountain air, panoramic views of the glowing capital skyline, and nightly raw acoustic sitar play.",
    locationName: "Trail 5 Foothills Path, Margalla Hills, Islamabad",
    coordinates: { x: 30, y: 15 },
    distance: "1.4 mi",
    priceRange: "$$",
    rating: 4.8,
    authenticityScore: 96,
    authenticityProof: "No commercial signs or billboards. Operated by two local university friends who source wild mint and herbs from the hills. They limit entry to 15 people at a time to maintain the serene wilderness acoustics.",
    communityNotes: [
      "Only accessible via a light 10-minute hike from the Trail 5 parking lot base.",
      "Bring a light shawl; the mountain wind gets chilly quickly after the sun dips behind the hills.",
      "Phone signals can be patchy, which adds to the peaceful disconnected atmosphere."
    ],
    mustTry: "Fresh Wild Mint Doodh Patti & Warm Cardamom Saffron Cake",
    images: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Sunset", "Outdoor", "Quiet", "Tea", "Islamabad", "Mountain"],
    reviews: [
      {
        id: "r2-1",
        author: "Ali Raza",
        rating: 5,
        comment: "The absolute best-kept secret of Islamabad. You can hear the wild stream bubbling nearby while listening to authentic sitar notes. It's a magical escape from the city.",
        date: "2026-06-25",
        isLocalGuide: true
      },
      {
        id: "r2-2",
        author: "Sana Butt",
        rating: 4,
        comment: "Beautiful trail views and excellent cardamom cake. It gets crowded right at sunset, so reach there by 5 PM to secure a wooden stool.",
        date: "2026-07-14",
        isLocalGuide: false
      }
    ]
  },
  {
    id: "spot-3",
    name: "Kartarpura Steam Bowls",
    vibe: "Late Night Authentic Street Food",
    description: "A legendary third-generation clay-hearth eatery hidden inside the narrow, historic labyrinth of old Rawalpindi. Operating since 1948, this cash-only corner is famous for slow-simmered stews cooked overnight in huge brass cauldrons over firewood coals, releasing rich aromas across the street.",
    locationName: "Alley 4, Kartarpura Bazar, Rawalpindi, Punjab",
    coordinates: { x: 38, y: 22 },
    distance: "0.8 mi",
    priceRange: "$",
    rating: 4.8,
    authenticityScore: 99,
    authenticityProof: "Family-run corner with no online delivery presence. Visited primarily by local Rawalpindi shift workers, taxi drivers, and food purists. The recipes are preserved family secrets handed down orally.",
    communityNotes: [
      "The best time to visit is midnight onwards when the paya stews reach peak flavor consistency.",
      "No high-end seating; sit on low plastic stools on the street pavement.",
      "Extremely crowded during winter nights. Tell them you want 'Kam-Mirch' (low spice) if you can't handle extreme heat."
    ],
    mustTry: "Slow-cooked Beef Siri Paye served with blistering hot sesame Kulcha",
    images: [
      "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Street Food", "Late-Night", "Spicy", "Rawalpindi", "Cheap Eats", "Paya"],
    reviews: [
      {
        id: "r3-1",
        author: "Chef Haroon",
        rating: 5,
        comment: "The level of flavor extraction in that bone broth is world-class. Cooked on firewood for 12 hours. Incredible culinary art in an ancient Rawalpindi alley.",
        date: "2026-07-02",
        isLocalGuide: true
      }
    ]
  },
  {
    id: "spot-4",
    name: "Blue Glaze Artisan Square",
    vibe: "Quiet Sufi Sanctuary Courtyard",
    description: "A serene hidden oasis tucked away right behind the ancient shrines of Multan. This courtyard functions as an active workshop for master artisans who practice the dying art of Kashigari (Multani Blue Tile glazing). Surrounded by shady neem trees and sweet petrichor, visitors can watch clay shaping while listening to soft Sufi flute melodies.",
    locationName: "Artisans Market Lane, near Shah Rukn-e-Alam Tomb, Multan, Punjab",
    coordinates: { x: 55, y: 65 },
    distance: "1.1 mi",
    priceRange: "$",
    rating: 4.9,
    authenticityScore: 97,
    authenticityProof: "Run by Ustad Mohsin, a sixth-generation state-honored master of blue pottery. Free access to the courtyard, with small tips welcomed for the local flute player.",
    communityNotes: [
      "Purchase a hand-painted blue clay saucer to support the local artisans directly; prices are highly honest.",
      "In the corner of the courtyard, they have a cold clay water dispenser which is incredibly sweet and refreshing.",
      "Visit during the afternoon when the sun highlights the hand-painted blue glaze on the tiles."
    ],
    mustTry: "Authentic Multani Sohan Halwa served warm in custom blue terracotta bowls",
    images: [
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Art", "Multan", "Quiet", "Sufi", "Historical", "Free"],
    reviews: [
      {
        id: "r4-1",
        author: "Mariam Bukhari",
        rating: 5,
        comment: "Multan is the city of saints and blue tiles, and this courtyard captures both beautifully. Listening to the flute while watching Ustad Mohsin paint was a core memory.",
        date: "2026-05-18",
        isLocalGuide: true
      }
    ]
  },
  {
    id: "spot-5",
    name: "Fort Munro Pine Sanctuary",
    vibe: "Mountain Breeze Tea Corner",
    description: "An incredibly peaceful wood-and-stone tea cabin perched high on the edge of a cliff in Fort Munro (the hill station of the Suleiman Range). Surrounded by ancient, whispering pine trees and rolling mountain mist, this remote space is operated by local tribal elders who brew delicious tea over open wood fires.",
    locationName: "Anari Hilltop Ridge, Fort Munro, Dera Ghazi Khan District, Punjab",
    coordinates: { x: 15, y: 70 },
    distance: "2.6 mi",
    priceRange: "$$",
    rating: 4.8,
    authenticityScore: 98,
    authenticityProof: "No commercial branding or franchises. Run entirely on regional firewood coals, serving local travelers, nomads, and shepherds. High authenticity verified with zero influencer deals.",
    communityNotes: [
      "The location sits at an altitude of 6,470 feet; expect thick mountain mist to roll in suddenly.",
      "Try to reach here around late afternoon to witness a majestic sunset over the rugged red Suleiman cliffs.",
      "There are no card machines; carry physical cash for food and parking."
    ],
    mustTry: "Pit-roasted Balochi Lamb Sajji & Green Cardamom Suleimani Tea",
    images: [
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Tea", "Mountain", "Sajji", "DG Khan", "Outdoor", "Sunset"],
    reviews: [
      {
        id: "r5-1",
        author: "Asad Khan",
        rating: 5,
        comment: "Outstanding Balochi Sajji! The flavor is incredibly smoky, roasted to perfection in a coal pit. Watching the mist roll through the pines in Fort Munro with cardamom tea is unmatched.",
        date: "2026-07-04",
        isLocalGuide: true
      }
    ]
  },
  {
    id: "spot-6",
    name: "Ghanta Ghar Clock Archive",
    vibe: "Quiet Study Cafe with Natural Light",
    description: "An independent second-floor archival book cafe hidden inside a British colonial-era brick building. Massive arched windows frame the bustling historic Clock Tower (Ghanta Ghar) of Faisalabad. It houses an impressive collection of vintage Urdu literature, poetry, and historical archives, offering a silent retreat for readers.",
    locationName: "Chiniot Bazar Lane, adjacent to Clock Tower, Faisalabad, Punjab",
    coordinates: { x: 62, y: 48 },
    distance: "0.5 mi",
    priceRange: "$$",
    rating: 4.7,
    authenticityScore: 94,
    authenticityProof: "Owned and curated by a local history lecturer. They do not sell textbooks or commercial pop novels. Sourced coffee beans are hand-roasted on a tiny, vintage gas roaster in the back.",
    communityNotes: [
      "Ask the host, Professor Iqbal, if you want to access the rare 1930s Faisalabad city plan maps.",
      "Laptops are only permitted on the side balcony tables to maintain a quiet reading room vibe.",
      "They make an excellent organic saffron syrup in-house to sweeten the local brews."
    ],
    mustTry: "Spiced Saffron Latte & Hand-ground Chickpea Halwa",
    images: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Books", "Faisalabad", "Quiet", "Coffee", "Indoor", "Historical"],
    reviews: [
      {
        id: "r6-1",
        author: "Zeeshan Ahmed",
        rating: 5,
        comment: "An incredible sanctuary of peace in the middle of Faisalabad's loudest market district. The saffron latte is marvelous, and the collection of old poetry is gold.",
        date: "2026-06-12",
        isLocalGuide: true
      }
    ]
  },
  {
    id: "spot-7",
    name: "Sufi Sitar Fort Ramparts",
    vibe: "Old-School Acoustic listening Lounge",
    description: "A weathered brick basement chamber built directly into the base of the ancient, towering Sialkot Fort ramparts. Every evening, local master instrument makers and folk musicians gather in this candle-lit retreat to tune handmade sitars, play classical raags, and share verses of Punjabi Sufi poetry in a raw, acoustic setting.",
    locationName: "Sialkot Fort Rampart Gate, Sialkot, Punjab",
    coordinates: { x: 78, y: 30 },
    distance: "0.9 mi",
    priceRange: "$",
    rating: 4.9,
    authenticityScore: 98,
    authenticityProof: "100% community-supported and volunteer-run. No digital sound amplification, no sponsorship banners, and no ticket charges. Funded strictly by small neighborly contributions for wood fuel and tea.",
    communityNotes: [
      "Sessions start strictly after evening prayers (Esha) and run late into the night.",
      "The chamber is small, with seating on traditional straw mats. Please remove shoes at the entrance.",
      "You are welcome to write down your favorite Sufi poetry verses on paper slips to suggest a performance."
    ],
    mustTry: "Gur Wali Chai (Chai sweetened with organic jaggery) & Spicy Roasted Chickpeas",
    images: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1484755560695-a4c748721c85?auto=format&fit=crop&w=600&q=80"
    ],
    tags: ["Music", "Sialkot", "Quiet", "Sufi", "Historical", "Indoor"],
    reviews: [
      {
        id: "r7-1",
        author: "Bilal Warraich",
        rating: 5,
        comment: "This is a sacred acoustic gem. The sound of sitars echoing off 500-year-old fort bricks is hypnotizing. Gur wali chai makes the night perfect.",
        date: "2026-07-16",
        isLocalGuide: true
      }
    ]
  }
];

export const VIBE_CATEGORIES = [
  "All Vibes",
  "Historic Courtyard Chai & Haveli View",
  "Scenic Rooftop Sunset with Margalla Breezes",
  "Late Night Authentic Street Food",
  "Quiet Sufi Sanctuary Courtyard",
  "Mountain Breeze Tea Corner",
  "Quiet Study Cafe with Natural Light",
  "Old-School Acoustic listening Lounge"
];

export const FILTER_TAGS = [
  "All",
  "Chai",
  "Historic",
  "Outdoor",
  "Indoor",
  "Sunset",
  "Quiet",
  "Street Food",
  "Late-Night",
  "Art",
  "Sufi",
  "Mountain",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Multan",
  "DG Khan",
  "Faisalabad",
  "Sialkot"
];
