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
    image: "/images/app-wardrobes.png",
    description:
      "Create clean, modern wardrobe elevations with tactile fabric textures, matte solid colours, and natural woodgrain decorative laminates.",
    recommendedFinishes: ["Linen & Fabric Textures", "Matte Woodgrains", "Solid Colours"],
    popularDesigns: ["Linen Texture", "Natural Oak", "Cloud White"],
    specHighlights: [
      "0.8mm decorative laminate thickness",
      "Wide variety of woodgrains & textures",
      "Easy to clean & maintain"
    ]
  },
  {
    id: "kitchens",
    name: "Kitchens",
    slug: "kitchens",
    subtitle: "Cabinetry & Kitchen Shutters",
    image: "/images/supply-furniture.png",
    description:
      "Decorative laminates and HPL suited for modern kitchen shutters, cabinetry, and pantry joinery with practical everyday maintenance.",
    recommendedFinishes: ["Gloss Marble", "Matte Stone", "Woodgrain"],
    popularDesigns: ["Calacatta White", "Charcoal Grey", "Walnut Crown"],
    specHighlights: [
      "0.8mm standard 4x8 ft sheets",
      "Smooth easy-wipe surface",
      "Consistent colour & finish"
    ]
  },
  {
    id: "doors",
    name: "Doors",
    slug: "doors",
    subtitle: "Interior Flush Doors",
    image: "/images/supply-fitout.png",
    description:
      "Finish interior flush doors with rich vertical woodgrains, stone tones, and contemporary decorative laminates for homes and offices.",
    recommendedFinishes: ["Woodgrain", "Brushed Metallic", "Matte Solid"],
    popularDesigns: ["Walnut Crown", "Smoked Oak", "Brushed Bronze"],
    specHighlights: [
      "0.8mm HPL for flush door bonding",
      "Uniform finish across door sets",
      "Available in matte, suede & textured"
    ]
  },
  {
    id: "living-rooms",
    name: "Living Rooms",
    slug: "living-rooms",
    subtitle: "TV Units & Wall Panelling",
    image: "/images/app-living-rooms.png",
    description:
      "Craft bespoke media consoles, feature walls, and residential joinery that bring warmth and modern character to living spaces.",
    recommendedFinishes: ["Stone & Marble", "Natural Oak", "Suede Finish"],
    popularDesigns: ["Grey Marble", "Natural Oak", "Bronze Metal"],
    specHighlights: [
      "Balanced matte and suede options",
      "Pairs easily with wood & stone accents",
      "Reliable batch consistency"
    ]
  },
  {
    id: "reception-offices",
    name: "Reception & Offices",
    slug: "reception-offices",
    subtitle: "Front Desks & Workspaces",
    image: "/images/hero-homepage.png",
    description:
      "Clean, professional decorative laminates and HPL for corporate reception counters, conference tables, and executive workstations.",
    recommendedFinishes: ["Marble Designs", "Brushed Bronze", "Matte Solids"],
    popularDesigns: ["Pietra Grey", "Brushed Bronze", "Charcoal Grey"],
    specHighlights: [
      "Designed for modern office joinery",
      "Variety of professional tones",
      "Competitive project pricing"
    ]
  },
  {
    id: "commercial-spaces",
    name: "Commercial Spaces",
    slug: "commercial-spaces",
    subtitle: "Retail, Cafes & Hospitality",
    image: "/images/app-commercial-spaces.png",
    description:
      "Versatile decorative laminates and HPL for retail counters, cafes, restaurants, and hospitality interiors across the UAE.",
    recommendedFinishes: ["Woodgrain", "Stone & Concrete", "Solid Colours"],
    popularDesigns: ["Concrete Grey", "Classic White", "Sage Green"],
    specHighlights: [
      "Consistent quality for fit-outs",
      "Reliable stock availability",
      "UAE-wide delivery support"
    ]
  }
];
