export interface ApplicationArea {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  image: string;
  description: string;
  recommendedFinishes: string[];
  popularDesigns: string[];
  specHighlights: string[];
}

export const APPLICATIONS: ApplicationArea[] = [
  {
    id: "wardrobes",
    name: "Wardrobes",
    slug: "wardrobes",
    subtitle: "Built-in & Walk-in Wardrobes",
    image: "https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1000&q=80",
    description: "Create seamless, luxurious wardrobe elevations with tactile linen textures, soft-touch solid colors, and synchronized warm woodgrains that resist daily friction.",
    recommendedFinishes: ["Linen & Fabric Textures", "Matte Woodgrains", "Anti-fingerprint Solids"],
    popularDesigns: ["SL-417 Linen Texture", "SL-101 Natural Oak", "SL-305 Cloud White"],
    specHighlights: ["Scratch & scuff resistant", "Non-fading under interior LED lights", "Hygienic odor-free surface"]
  },
  {
    id: "kitchens",
    name: "Kitchens",
    slug: "kitchens",
    subtitle: "Cabinetry & Kitchen Islands",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80",
    description: "Engineered to withstand humidity, grease, and repeated cleaning. Ideal for sleek handle-less shutters, base cabinets, and monolithic waterfall islands.",
    recommendedFinishes: ["Gloss Marble", "Matte Stone", "Deep Woodgrain"],
    popularDesigns: ["SL-209 Calacatta White", "SL-612 Charcoal Grey", "SL-102 Walnut Crown"],
    specHighlights: ["Steam and moisture resistant", "Resistant to citrus, oils & spices", "Impact durable edges"]
  },
  {
    id: "doors",
    name: "Doors",
    slug: "doors",
    subtitle: "Interior & Main Flush Doors",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    description: "Transform standard door blanks into statement architectural entryways with rich vertical woodgrains and contemporary architectural finishes.",
    recommendedFinishes: ["Crown Cut Woodgrain", "Brushed Metallic", "Matte Solid"],
    popularDesigns: ["SL-102 Walnut Crown", "SL-103 Smoked Oak", "SL-523 Brushed Bronze"],
    specHighlights: ["High dimensional stability", "Uniform color across multiple door sets", "Post-forming flexibility"]
  },
  {
    id: "living-rooms",
    name: "Living Rooms",
    slug: "living-rooms",
    subtitle: "TV Units & Wall Paneling",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1000&q=80",
    description: "Craft bespoke media consoles, fluted feature walls, and acoustic wall paneling that deliver depth, luxury, and warmth to modern residential living.",
    recommendedFinishes: ["Stone & Marble", "Natural Oak", "Suede Finish"],
    popularDesigns: ["SL-207 Grey Marble", "SL-101 Natural Oak", "SL-522 Bronze Metal"],
    specHighlights: ["Thermal resistance behind electronic gear", "Zero glare under ambient lighting", "Easy maintenance"]
  },
  {
    id: "reception-offices",
    name: "Reception & Offices",
    slug: "reception-offices",
    subtitle: "Front Desks & Executive Suites",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80",
    description: "Leave an unforgettable first impression. High-performance surface solutions for corporate reception counters, conference credenzas, and executive desking.",
    recommendedFinishes: ["Marble Reproduction", "Brushed Bronze", "Anti-fingerprint Matte"],
    popularDesigns: ["SL-208 Pietra Grey", "SL-523 Brushed Bronze", "SL-614 Charcoal Grey (Ultra)"],
    specHighlights: ["Tested for heavy commercial traffic", "Resistant to coffee cup rings & disinfectants", "Curved reception panel capability"]
  },
  {
    id: "commercial-spaces",
    name: "Commercial Spaces",
    slug: "commercial-spaces",
    subtitle: "Retail, Hotels & Restaurants",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80",
    description: "Robust surface laminates for high-traffic environments including boutique retail shops, restaurants, hotel lobbies, clinics, and education facilities.",
    recommendedFinishes: ["Heavy Duty 1.2mm HPL", "Compact Laminates", "Textured Solids"],
    popularDesigns: ["SL-421 Concrete Grey", "SL-301 Classic White", "SL-325 Sage Green"],
    specHighlights: ["Fire retardant options available", "Bacterial resistant surface rating", "Long lifecycle value"]
  }
];
