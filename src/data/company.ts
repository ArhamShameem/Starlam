export const COMPANY = {
  name: "STARLAM",
  legalName: "STARLAM BUILDING MATERIALS TRADING LLC",
  tagline: "Surfaces for Modern Spaces",
  motto: "LAMINATES THAT BRING IDEAS TO LIFE",
  description:
    "Starlam Building Materials Trading LLC is a Dubai-based supplier of decorative laminates and HPL for furniture, joinery and interior fit-out requirements across the UAE.",
  establishedYear: "2024",
  founderExperience: "20+ Years",
  locations: "Dubai, Serving Across the UAE",
  address: "Industrial Area, Dubai, United Arab Emirates",
  mapEmbedUrl: "https://maps.google.com/maps?q=Dubai,UAE&t=&z=12&ie=UTF8&iwloc=&output=embed",
  mapLink: "https://maps.google.com/?q=Dubai,UAE",
  phone: "+971 4 321 5678",
  phone2: "+971 58 282 8477",
  whatsapp: "+971 58 282 8477",
  whatsappNumberRaw: "971582828477",
  whatsappUrl:
    "https://wa.me/971582828477?text=Hello%20Starlam,%20I%20would%20like%20to%20enquire%20about%20your%20decorative%20laminates%20%26%20HPL.",
  email: "info@starlamuae.com",
  secondaryEmail: "info@starlambuildingmaterials.com",
  workingHours: "Monday - Saturday: 8:00 AM – 6:30 PM (GST)"
};

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${COMPANY.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export const VALUE_PROPS = [
  {
    icon: "ShieldCheck",
    title: "Consistent Quality",
    subtitle: "For lasting interiors",
    description:
      "Reliable 0.8mm decorative laminates and HPL selected for everyday durability, clean finishes, and dependable performance."
  },
  {
    icon: "Layers",
    title: "Wide Variety",
    subtitle: "Woodgrains, marble, solids & textures",
    description:
      "A curated collection spanning woodgrains, stone & marble, solid colours, fabric textures, and metallic finishes."
  },
  {
    icon: "BadgePercent",
    title: "Competitive Pricing",
    subtitle: "Direct trade & project value",
    description:
      "Balanced pricing structured for interior contractors, joinery workshops, furniture makers, and retail traders."
  },
  {
    icon: "Truck",
    title: "Reliable Supply",
    subtitle: "UAE-wide delivery & samples",
    description:
      "Ready Dubai stock, dependable delivery across the UAE, and complimentary physical samples to compare before ordering."
  }
];

export const WHO_WE_SUPPLY = [
  {
    title: "Interior Contractors",
    description:
      "Supplying interior contractors with consistent quality, ready availability, and dependable delivery schedules.",
    image: "/images/supply-joinery.png",
    icon: "HardHat"
  },
  {
    title: "Joinery Companies",
    description:
      "Providing 0.8mm decorative laminates that cut cleanly and bond smoothly for residential and commercial joinery.",
    image: "/images/supply-fitout.png",
    icon: "Layers"
  },
  {
    title: "Furniture Manufacturers",
    description:
      "Consistent supply of decorative laminates and HPL for wardrobes, cabinetry, desks, and shelving.",
    image: "/images/supply-furniture.png",
    icon: "Armchair"
  },
  {
    title: "Fit-Out Companies",
    description:
      "Practical laminate options and responsive support for office, hospitality, and retail fit-out projects.",
    image: "/images/hero-homepage.png",
    icon: "Building2"
  },
  {
    title: "Retail Traders",
    description:
      "Trade-friendly pricing, dependable replenishment, and wide design variety for building material dealers.",
    image: "/images/supply-commercial.png",
    icon: "Store"
  },
  {
    title: "Designers & Specifiers",
    description:
      "Physical sample swatches and direct assistance to help match tones, textures, and project requirements.",
    image: "/images/supply-designers.png",
    icon: "Compass"
  }
];
