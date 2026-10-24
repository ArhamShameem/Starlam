export interface FAQItem {
  id: string;
  category: "General" | "Products & Specifications" | "Samples" | "Orders & Delivery" | "Pricing & Payments" | "Applications" | "Others";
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
    answer: "Starlam offers a comprehensive range of high-pressure decorative laminates (HPL) including woodgrains, stone & marble reproductions, solid architectural colours, tactile fabric/linen textures, and metallic/special finishes. We also supply compact laminates for heavy-duty and wet area applications."
  },
  {
    id: "faq-2",
    category: "Products & Specifications",
    question: "What thickness options are available?",
    answer: "Our standard decorative laminate sheets are available primarily in 0.8mm and 1.0mm thickness, which are ideal for joinery, furniture, and wall paneling. We also provide heavy-duty 1.2mm grade and compact board thicknesses ranging from 4mm to 18mm upon request."
  },
  {
    id: "faq-3",
    category: "Products & Specifications",
    question: "What is the standard sheet size?",
    answer: "The industry standard sheet size stocked across our entire collection is 1220 mm x 2440 mm (equivalent to 4 ft x 8 ft). Selected designs may also be available in 1300 mm x 3050 mm (4.25 ft x 10 ft) for continuous door height paneling."
  },
  {
    id: "faq-4",
    category: "Orders & Delivery",
    question: "Do you keep all designs in stock?",
    answer: "Yes, we maintain substantial ready stock of our core collection (129+ designs) in our UAE warehouse facility in Dubai to ensure same-day dispatch and rapid turnaround for ongoing projects."
  },
  {
    id: "faq-5",
    category: "Samples",
    question: "Can I get samples?",
    answer: "Absolutely! We provide complimentary physical sample swatches (approx. A5 size) and sample folders for interior designers, architects, joinery contractors, and clients. You can request samples directly through our website sample basket or by contacting our team via WhatsApp."
  },
  {
    id: "faq-6",
    category: "Orders & Delivery",
    question: "Do you provide delivery across the UAE?",
    answer: "Yes! We offer swift UAE-wide delivery across Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah. Free delivery is available on qualifying commercial batch orders."
  },
  {
    id: "faq-7",
    category: "Pricing & Payments",
    question: "Is there a minimum order quantity (MOQ)?",
    answer: "We support both trade clients and individual buyers! There is no strict MOQ for standard in-stock designs — you can order single sheets for sample prototypes or full container loads for large interior developments. Volume commercial discounts apply automatically."
  },
  {
    id: "faq-8",
    category: "Pricing & Payments",
    question: "How can I get a quotation?",
    answer: "You can request a quote instantly using our online 'Request a Quote' form, by sending your bill of quantities (BOQ) or design codes to info@starlamuae.com, or by messaging our sales desk via WhatsApp at +971 58 282 8477. We typically respond within 1-2 business hours."
  },
  {
    id: "faq-9",
    category: "Others",
    question: "Can you help me find a matching design or replace an existing laminate?",
    answer: "Yes! Our surface specialists have over 20 years of experience. Use our 'Share Your Requirement' tool to upload a photo of your existing laminate or architectural render, and our team will match it with the closest texture, color, and finish from our collection."
  },
  {
    id: "faq-10",
    category: "General",
    question: "Who are your main customers?",
    answer: "We primarily supply interior fit-out contractors, joinery and carpentry workshops, furniture manufacturers, retail traders, interior designers, and architects. We are also happy to welcome individual homeowners selecting surfaces for their own residences."
  },
  {
    id: "faq-11",
    category: "Applications",
    question: "Are Starlam laminates suitable for kitchen countertops and wet areas?",
    answer: "Yes, our high-pressure laminates are heat-resistant, scratch-resistant, and non-porous, making them well-suited for kitchen cabinets, islands, and pantry worktops. For wet shower stalls or washroom cubicles, we recommend our solid compact laminate boards which are 100% waterproof."
  },
  {
    id: "faq-12",
    category: "Products & Specifications",
    question: "What maintenance is required for decorative laminates?",
    answer: "Starlam laminates require very little maintenance. Simply wipe the surface with a soft damp microfiber cloth and mild soapy water or glass cleaner. Avoid abrasive powders or steel wool pads to keep the luster flawless."
  }
];
