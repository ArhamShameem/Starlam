export interface Product {
  id: string;
  code: string;
  name: string;
  category:
    | "Woodgrain"
    | "Stone & Marble"
    | "Solid Colours"
    | "Fabric & Textured"
    | "Metallic & Special";
  finish: "Matte" | "Gloss" | "Suede" | "Textured";
  thickness: string[];
  sheetSize: string;
  colorFamily:
    | "Brown"
    | "White"
    | "Grey"
    | "Black"
    | "Metallic"
    | "Green"
    | "Blue"
    | "Warm Neutral";
  image: string;
  featured?: boolean;
  isPopular?: boolean;
  description: string;
  features: string[];
  recommendedApplications: string[];
}

export const CATEGORIES = [
  { name: "Woodgrain", slug: "woodgrain", icon: "Layers" },
  { name: "Stone & Marble", slug: "stone-marble", icon: "Grid" },
  { name: "Solid Colours", slug: "solid-colours", icon: "Palette" },
  { name: "Fabric & Textured", slug: "fabric-textured", icon: "Sparkles" },
  { name: "Metallic & Special", slug: "metallic-special", icon: "Flame" }
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "sl-101",
    code: "SL-101",
    name: "Natural Oak",
    category: "Woodgrain",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Brown",
    image: "/images/app-wardrobes.png",
    featured: true,
    isPopular: true,
    description:
      "Natural oak woodgrain decorative laminate bringing warm, timeless character to modern joinery and furniture.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Consistent matte finish",
      "Easy-to-clean surface"
    ],
    recommendedApplications: [
      "Wardrobes",
      "Kitchen Cabinets",
      "Wall Panelling",
      "Office Desks"
    ]
  },
  {
    id: "sl-102",
    code: "SL-102",
    name: "Walnut Crown",
    category: "Woodgrain",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Brown",
    image: "/images/app-living-rooms.png",
    featured: true,
    isPopular: true,
    description:
      "Rich crown-cut walnut woodgrain decorative laminate suited for executive interiors, living rooms, and bespoke joinery.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Warm natural grain pattern",
      "Reliable finish consistency"
    ],
    recommendedApplications: [
      "Executive Offices",
      "Living Room Wall Units",
      "Interior Doors",
      "Wardrobes"
    ]
  },
  {
    id: "sl-103",
    code: "SL-103",
    name: "Smoked Oak",
    category: "Woodgrain",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Brown",
    image: "/images/supply-fitout.png",
    featured: false,
    isPopular: true,
    description:
      "Deep smoked oak woodgrain with balanced dark undertones for contemporary commercial and residential joinery.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Smooth matte surface",
      "Easy maintenance"
    ],
    recommendedApplications: [
      "Retail Displays",
      "Kitchen Cabinetry",
      "Wardrobes"
    ]
  },
  {
    id: "sl-207",
    code: "SL-207",
    name: "Grey Marble",
    category: "Stone & Marble",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Grey",
    image: "/images/app-commercial-spaces.png",
    featured: true,
    isPopular: true,
    description:
      "Refined grey stone decorative laminate with natural veining, delivering stone aesthetics with straightforward carpentry installation.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Lightweight stone alternative",
      "Easy-to-wipe matte surface"
    ],
    recommendedApplications: [
      "Reception Counters",
      "Commercial Spaces",
      "Living Room Units",
      "Cafes & Retail"
    ]
  },
  {
    id: "sl-208",
    code: "SL-208",
    name: "Pietra Grey",
    category: "Stone & Marble",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Grey",
    image: "/images/supply-designers.png",
    featured: true,
    isPopular: true,
    description:
      "Dark charcoal marble decorative laminate accented with crisp veining for sleek modern interiors.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Clean matte texture",
      "Consistent colour tone"
    ],
    recommendedApplications: [
      "Reception Desks",
      "Kitchen Cabinetry",
      "Feature Walls"
    ]
  },
  {
    id: "sl-209",
    code: "SL-209",
    name: "Calacatta White",
    category: "Stone & Marble",
    finish: "Gloss",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "White",
    image: "/images/supply-commercial.png",
    featured: true,
    isPopular: true,
    description:
      "Classic Calacatta marble decorative laminate featuring subtle grey veining on a bright gloss surface.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Bright gloss finish",
      "Simple everyday cleaning"
    ],
    recommendedApplications: [
      "Kitchen Cabinets",
      "Retail Counters",
      "Feature Panelling"
    ]
  },
  {
    id: "sl-301",
    code: "SL-301",
    name: "Classic White",
    category: "Solid Colours",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "White",
    image: "/images/supply-furniture.png",
    featured: true,
    isPopular: true,
    description:
      "Crisp, uniform solid white decorative laminate stocked for cabinetry, wardrobes, partitions, and commercial millwork.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Uniform solid colour",
      "Ready stock availability"
    ],
    recommendedApplications: [
      "Wardrobe Carcasses",
      "Office Furniture",
      "Modular Kitchens"
    ]
  },
  {
    id: "sl-305",
    code: "SL-305",
    name: "Cloud White",
    category: "Solid Colours",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "White",
    image: "/images/supply-joinery.png",
    featured: true,
    isPopular: true,
    description:
      "Warm off-white solid decorative laminate that softens ambient lighting for calm residential and commercial interiors.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Soft matte finish",
      "Easy to pair with woodgrains"
    ],
    recommendedApplications: [
      "Residential Cabinetry",
      "Living Room Units",
      "Showrooms"
    ]
  },
  {
    id: "sl-417",
    code: "SL-417",
    name: "Linen Texture",
    category: "Fabric & Textured",
    finish: "Textured",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Warm Neutral",
    image: "/images/supply-designers.png",
    featured: true,
    isPopular: true,
    description:
      "Tactile woven textile-inspired decorative laminate bringing warmth and subtle depth to wardrobes and wall panels.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Tactile textured finish",
      "Easy wipe maintenance"
    ],
    recommendedApplications: [
      "Walk-in Wardrobes",
      "Bedroom Panelling",
      "Hospitality Interiors"
    ]
  },
  {
    id: "sl-522",
    code: "SL-522",
    name: "Bronze Metal",
    category: "Metallic & Special",
    finish: "Suede",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Metallic",
    image: "/images/hero-homepage.png",
    featured: true,
    isPopular: true,
    description:
      "Warm bronze-toned decorative laminate crafted for feature walls, reception counters, and luxury interior accents.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Warm metallic aesthetic",
      "Clean finish for trim & panels"
    ],
    recommendedApplications: [
      "Reception Counters",
      "Feature Walls",
      "Commercial Spaces"
    ]
  },
  {
    id: "sl-614",
    code: "SL-614",
    name: "Charcoal Grey",
    category: "Solid Colours",
    finish: "Matte",
    thickness: ["0.8mm"],
    sheetSize: "1220 x 2440 mm (4 x 8 ft)",
    colorFamily: "Grey",
    image: "/images/app-commercial-spaces.png",
    featured: true,
    isPopular: true,
    description:
      "Deep charcoal solid decorative laminate designed to contrast effortlessly with oak, walnut, and metallic finishes.",
    features: [
      "0.8mm decorative laminate (HPL)",
      "Standard 1220 x 2440 mm sheet",
      "Rich matte tone",
      "Versatile for modern spaces"
    ],
    recommendedApplications: [
      "Kitchen Base Units",
      "Office Desks",
      "Retail Fit-Outs"
    ]
  }
];
