export interface FAQItem {
  id: string;
  category:
    | "General"
    | "Products & Specifications"
    | "Samples"
    | "Orders & Delivery"
    | "Pricing & Payments"
    | "Applications"
    | "Others";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  "General",
  "Products & Specifications",
  "Samples",
  "Orders & Delivery",
  "Pricing & Payments",
  "Applications",
  "Others"
] as const;

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "What types of laminates do you offer?",
    answer:
      "Starlam offers decorative laminates and high-pressure laminates (HPL) across woodgrains, stone & marble, solid colours, fabric & textured finishes, and metallic/special designs."
  },
  {
    id: "faq-2",
    category: "Products & Specifications",
    question: "What thickness option is available?",
    answer:
      "Our decorative laminates are supplied in standard 0.8mm thickness, suited for furniture, joinery, cabinetry, doors, and interior fit-out applications."
  },
  {
    id: "faq-3",
    category: "Products & Specifications",
    question: "What is the standard sheet size?",
    answer:
      "The standard sheet size across our collection is 1220 mm x 2440 mm (4 ft x 8 ft)."
  },
  {
    id: "faq-4",
    category: "Orders & Delivery",
    question: "Do you keep designs in stock in the UAE?",
    answer:
      "Yes, we maintain stock in our Dubai facility to support regular joinery orders and project requirements. Contact us on WhatsApp to confirm real-time stock for specific codes and quantities."
  },
  {
    id: "faq-5",
    category: "Samples",
    question: "Can I get physical samples?",
    answer:
      "Yes! You can select the designs you want to compare and send your sample list directly to our team via WhatsApp using the Request Sample drawer or by messaging us directly."
  },
  {
    id: "faq-6",
    category: "Orders & Delivery",
    question: "Do you provide delivery across the UAE?",
    answer:
      "Yes, we provide reliable delivery across Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah on qualifying orders."
  },
  {
    id: "faq-7",
    category: "Pricing & Payments",
    question: "Is there a minimum order quantity (MOQ)?",
    answer:
      "We support both trade customers and individual buyers. Reach out to us on WhatsApp with your required designs and sheet counts for pricing and availability."
  },
  {
    id: "faq-8",
    category: "Pricing & Payments",
    question: "How can I get pricing or availability?",
    answer:
      "Simply message us directly on WhatsApp or call our sales desk with your design codes and quantity. Our team responds promptly with competitive trade and project pricing."
  },
  {
    id: "faq-9",
    category: "Others",
    question: "Can you help me find a matching design or replace an existing laminate?",
    answer:
      "Yes! Send us a photo or reference image on WhatsApp and our team will recommend the closest matching decorative laminate from our collection."
  },
  {
    id: "faq-10",
    category: "General",
    question: "Who are your main customers?",
    answer:
      "We supply interior contractors, joinery companies, furniture manufacturers, fit-out companies, retail traders, and designers & specifiers. Individual customers are welcome too."
  },
  {
    id: "faq-11",
    category: "Applications",
    question: "Where can Starlam 0.8mm decorative laminates be used?",
    answer:
      "They are widely used for wardrobes, kitchen cabinetry, interior doors, TV units, wall panelling, reception desks, office furniture, and retail fit-outs."
  },
  {
    id: "faq-12",
    category: "Products & Specifications",
    question: "What maintenance is required for decorative laminates?",
    answer:
      "Simply wipe the surface with a soft damp cloth and mild soap or standard non-abrasive cleaner. Avoid harsh abrasives or steel wool pads."
  }
];
