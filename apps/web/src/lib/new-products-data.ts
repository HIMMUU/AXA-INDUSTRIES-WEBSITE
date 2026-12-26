export type NewProductAccent = 'rose' | 'blue' | 'cyan' | 'slate';

export type NewProductCategorySlug =
  | 'combo-machines'
  | 'commercial-water-coolers'
  | 'sanitary-napkin-vending'
  | 'vending-machines';

export interface NewProductImage {
  /** Base Cloudinary URL (without transformation segment) or versioned delivery URL */
  url: string;
  publicId: string;
  /** Original SEO filename from Google Drive */
  file: string;
  alt: string;
  width: number;
  height: number;
  /** Marks low-resolution images that must only be rendered as thumbnails */
  thumbnailOnly?: boolean;
}

export interface NewProductSpec {
  label: string;
  value: string;
}

export interface NewProductFaq {
  q: string;
  a: string;
}

export interface NewProductRelatedLink {
  label: string;
  href: string;
  note?: string;
}

export interface NewProductData {
  slug: string;
  name: string;
  cardTitle: string;
  cardSummary: string;
  cardCta: 'View Specs' | 'Request Quote';
  brand: 'AXA Industries' | 'Voltas';
  brandSupplyNote?: string;
  category: string;
  categorySlug: NewProductCategorySlug;
  accent: NewProductAccent;
  eyebrow: string;
  h1: string;
  subheading: string;
  intro: string;
  /** Always null until Product confirms pricing */
  price: null;
  currency: 'INR';
  gstNote: string;
  quoteOnly: boolean;
  /** Only true when DATA.md explicitly states a warranty */
  hasStatedWarranty: boolean;
  warrantyBadgeLabel?: string;
  trustBadges: string[];
  highlights: { title?: string; text: string }[];
  specs: NewProductSpec[];
  /** Stored for future updates; not rendered while TBC */
  tbcFields: string[];
  bestFor: string[];
  seoGuideHeading: string;
  seoGuideCopy: string;
  faqs: NewProductFaq[];
  images: NewProductImage[];
  seo: {
    title: string;
    metaDescription: string;
    primaryKeyword: string;
  };
  relatedLinks: NewProductRelatedLink[];
  complianceNotice?: string;
}

/**
 * Helper to generate optimized Cloudinary delivery URLs with responsive sizing.
 */
export function buildCloudinaryProductUrl(
  baseUrl: string,
  width: 600 | 1200 | 1600 = 1200
): string {
  if (!baseUrl) return '';
  if (!baseUrl.includes('res.cloudinary.com')) return baseUrl;
  const transform = `f_auto,q_auto,w_${width},c_limit`;
  return baseUrl.replace(
    /\/image\/upload\/(?:[^/]+\/)*(v\d+\/)/,
    `/image/upload/${transform}/$1`
  );
}

/**
 * Populate via scripts after Cloudinary upload. All URLs point strictly to Cloudinary CDN
 * (res.cloudinary.com/j0f3i5re) so zero images are committed to the GitHub repository.
 */
export const NEW_PRODUCTS: NewProductData[] = [
  {
    slug: 'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine',
    name: 'AXA 2-in-1 Sanitary Napkin Vending & Incinerator Combo Machine',
    cardTitle: 'AXA 2-in-1 Combo Machine',
    cardSummary: '50-pad vending + 80 pads/day incinerator in one wall-mounted unit.',
    cardCta: 'View Specs',
    brand: 'AXA Industries',
    category: 'Sanitary Napkin Vending & Disposal',
    categorySlug: 'combo-machines',
    accent: 'rose',
    eyebrow: 'Sanitary Napkin Vending & Incinerator Combo',
    h1: 'AXA 2-in-1 Sanitary Napkin Vending & Incinerator Combo Machine',
    subheading: 'Dispense fresh pads. Dispose of used ones safely. One wall-mounted unit.',
    intro:
      'A complete menstrual hygiene solution in one compact, wall-mounted unit. Dispense fresh sanitary pads easily and dispose of used ones safely into clean ash — all in one durable machine built for schools, offices, and public washrooms.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: false,
    trustBadges: [
      'Made in India',
      'ISO 9001:2015 Certified Manufacturing',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { title: '50-Pad Vending', text: 'Holds up to 50 sanitary pads with simple ₹5 coin operation.' },
      { title: '80-Pad Burning', text: 'Safely burns up to 80 used pads a day into sterile ash.' },
      {
        title: 'Easy to Use',
        text: 'Clear step-by-step instructions, digital display, and indicator lights.'
      },
      {
        title: 'Clean & Odor-Free',
        text: 'Top exhaust pipe vents fumes outdoors; front pull-out ash tray makes cleaning simple.'
      },
      {
        title: 'Safe & Durable',
        text: 'Sturdy pink powder-coated metal body with key locks to protect stock and coins.'
      },
      {
        title: 'Space-Saving',
        text: 'Wall-mounted 2-in-1 design fits neatly into any washroom.'
      }
    ],
    specs: [
      { label: 'Vending Capacity', value: '50 Pads (₹5 Coin-Operated)' },
      { label: 'Burning Capacity', value: '80 Pads/Day' },
      { label: 'Display', value: 'Digital display with step-by-step instructions and indicator lights' },
      { label: 'Exhaust', value: 'Top exhaust pipe vents fumes outdoors' },
      { label: 'Ash Tray', value: 'Front pull-out ash tray' },
      { label: 'Body', value: 'Powder-Coated Metal (Pink), key locks for stock and coins' },
      { label: 'Mount Type', value: 'Wall-Mounted' },
      { label: 'Origin', value: 'Made in India' }
    ],
    tbcFields: ['dimensions', 'weight', 'power', 'warranty'],
    bestFor: ['Schools', 'Colleges', 'Offices', 'Hospitals', 'Hostels', 'Public washrooms'],
    seoGuideHeading: 'What is a sanitary napkin vending and incinerator combo machine?',
    seoGuideCopy:
      'A combo machine combines two washroom essentials — a sanitary napkin dispenser and a sanitary napkin incinerator — in a single wall-mounted unit. Users get a fresh pad from the vending section and dispose of the used pad in the incinerator section, where it is burnt into sterile ash. This removes the need for two separate machines, saves washroom space, and keeps disposal hygienic and odor-free. The AXA 2-in-1 combo vends 50 pads and burns up to 80 pads a day, making it suitable for schools, colleges, offices, hospitals, and hostels that need round-the-clock menstrual hygiene facilities.',
    faqs: [
      {
        q: 'How many pads does the combo machine hold and burn?',
        a: 'It holds 50 sanitary pads for vending and burns up to 80 used pads per day into sterile ash.'
      },
      {
        q: 'How do users buy a pad from the machine?',
        a: 'With simple ₹5 coin operation, guided by step-by-step instructions, a digital display, and indicator lights.'
      },
      {
        q: 'Is the machine wall-mounted?',
        a: 'Yes, the 2-in-1 design is wall-mounted and space-saving, with a top exhaust pipe and a front pull-out ash tray for easy cleaning.'
      },
      {
        q: 'What is the price of the AXA 2-in-1 combo machine?',
        a: 'Pricing depends on quantity and installation requirements. Request a quote on WhatsApp at +91 85951 56873 for current factory pricing.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300062/axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-1.jpg',
        publicId: 'axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-1',
        file: 'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-1.jpg',
        alt: 'AXA 2-in-1 sanitary napkin vending and incinerator combo machine front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300063/axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-2.jpg',
        publicId: 'axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-2',
        file: 'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-2.jpg',
        alt: 'Wall-mounted sanitary napkin vending and disposal combo machine by AXA Industries',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300065/axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-3.jpg',
        publicId: 'axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-3',
        file: 'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-3.jpg',
        alt: 'AXA combo machine digital display and coin operation',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300069/axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-4.jpg',
        publicId: 'axa-products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-4',
        file: 'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine-4.jpg',
        alt: 'Pink powder-coated sanitary napkin vending incinerator combo machine side view',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: 'Sanitary Napkin Vending & Incinerator Combo Machine (50 Pads) | AXA Industries',
      metaDescription:
        'AXA 2-in-1 sanitary napkin vending & incinerator combo machine: 50-pad ₹5 coin vending + 80 pads/day burning, wall-mounted, digital display. Get a quote from AXA Industries.',
      primaryKeyword: 'sanitary napkin vending and incinerator combo machine'
    },
    relatedLinks: [
      {
        label: 'AXA Sanitary Napkin Vending Machine 60 Pads',
        href: '/products/axa-sanitary-napkin-vending-machine-60-pads',
        note: 'Automatic coin-operated · viewing window'
      },
      {
        label: 'AXA Sanitary Napkin Vending Machine 100 Pads',
        href: '/products/axa-sanitary-napkin-vending-machine-100-pads',
        note: 'High capacity · lockable stock + first aid box'
      },
      {
        label: 'AXA SND Sanitary Napkin Incinerator',
        href: '/products/axa-ecoburn-100-sanitary-napkin-disposal-machine',
        note: 'Dedicated electric incinerator range'
      },
      {
        label: 'AXA AutoVend 50 Vending Machine',
        href: '/products/axa-autovend-50-sanitary-napkin-vending-machine',
        note: 'Standalone 50-pad vending dispenser'
      }
    ]
  },
  {
    slug: 'voltas-40-80-fss-80-litre-water-cooler',
    name: 'Voltas 40/80 FSS 80 Litre Water Cooler',
    cardTitle: 'Voltas 40/80 FSS',
    cardSummary: '80 L storage · 40 L/hr cooling · SS 304 tank.',
    cardCta: 'View Specs',
    brand: 'Voltas',
    brandSupplyNote: 'Voltas commercial water cooler supplied and installed by AXA Industries.',
    category: 'Commercial Water Coolers',
    categorySlug: 'commercial-water-coolers',
    accent: 'cyan',
    eyebrow: 'Commercial Water Coolers (Voltas)',
    h1: 'Voltas 40/80 FSS 80 Litre Water Cooler',
    subheading: '40 L/hr cooling · 80 L SS 304 storage · Built for steady chilled water all day.',
    intro:
      'A compact, heavy-duty commercial water cooler with 40 L/hr cooling and an 80 L food-grade SS 304 storage tank. Ideal for offices, schools, and clinics needing steady chilled water all day. Supplied and installed by AXA Industries.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: true,
    warrantyBadgeLabel: '1-Year Warranty (supplier stated)',
    trustBadges: [
      '1-Year Warranty (supplier stated)',
      'ISO 9001:2015 Certified Supply',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { text: '40 L/hr cooling' },
      { text: '80 L SS 304 tank' },
      { text: '2 stainless steel taps' },
      { text: '35 mm in-situ PUF insulation' },
      { text: 'Tropicalized reciprocating compressor' },
      { text: '10°C–25°C cooling range' },
      { text: '1-year warranty' }
    ],
    specs: [
      { label: 'Cooling Capacity', value: '40 L/hr' },
      { label: 'Storage', value: '80 L SS 304' },
      { label: 'Taps', value: '2 Stainless Steel' },
      { label: 'Insulation', value: '35 mm In-Situ PUF' },
      { label: 'Compressor', value: 'Tropicalized Reciprocating' },
      { label: 'Cooling Range', value: '10°C–25°C' },
      { label: 'Warranty', value: '1 Year (as stated by supplier)' }
    ],
    tbcFields: ['dimensions', 'weight', 'power'],
    bestFor: ['Offices', 'Schools', 'Clinics'],
    seoGuideHeading: 'How to choose an 80 litre commercial water cooler',
    seoGuideCopy:
      'For a commercial water cooler, match cooling capacity (litres per hour) to peak-hour demand and storage capacity to total daily usage. The Voltas 40/80 FSS cools 40 litres every hour and stores 80 litres in a food-grade SS 304 tank, so chilled water stays available through busy office and school hours. In-situ PUF insulation reduces heat gain, and the tropicalized reciprocating compressor is designed for Indian summer conditions. If your peak demand is higher, compare the faster-cooling Voltas 60/80 FSS or the larger Voltas 60/120 FSS.',
    faqs: [
      {
        q: 'What is the cooling and storage capacity of the Voltas 40/80 FSS?',
        a: 'It cools 40 litres per hour and stores 80 litres in a food-grade SS 304 tank with 2 stainless steel taps.'
      },
      {
        q: 'What temperature range does it cool to?',
        a: 'The cooling range is 10°C–25°C, with 35 mm in-situ PUF insulation to retain cold during use.'
      },
      {
        q: 'Does it come with a warranty?',
        a: 'Yes, a 1-year warranty is stated for this model. Confirm coverage terms in your quotation.'
      },
      {
        q: 'What is the price of the Voltas 40/80 FSS water cooler?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current pricing with supply and installation.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300073/axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-1.jpg',
        publicId: 'axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-1',
        file: 'voltas-40-80-fss-80-litre-water-cooler-1.jpg',
        alt: 'Voltas 40/80 FSS 80 litre commercial water cooler front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300075/axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-2.jpg',
        publicId: 'axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-2',
        file: 'voltas-40-80-fss-80-litre-water-cooler-2.jpg',
        alt: 'Voltas 80 litre SS 304 water cooler with two stainless steel taps',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300077/axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-3.jpg',
        publicId: 'axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-3',
        file: 'voltas-40-80-fss-80-litre-water-cooler-3.jpg',
        alt: 'Commercial water cooler for office and school by Voltas',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300082/axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-4.jpg',
        publicId: 'axa-products/voltas-40-80-fss-80-litre-water-cooler/voltas-40-80-fss-80-litre-water-cooler-4',
        file: 'voltas-40-80-fss-80-litre-water-cooler-4.jpg',
        alt: 'Voltas 40/80 water cooler side view supplied by AXA Industries',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: 'Voltas 40/80 FSS 80 Litre Water Cooler | 40 L/hr Cooling | AXA Industries',
      metaDescription:
        'Voltas 40/80 FSS commercial water cooler with 40 L/hr cooling, 80 L SS 304 tank, 2 SS taps and 1-year warranty. Supply & installation by AXA Industries. Get a quote.',
      primaryKeyword: 'Voltas 80 litre water cooler'
    },
    relatedLinks: [
      {
        label: 'Voltas 60/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-60-80-fss-80-litre-water-cooler',
        note: 'Compare faster 60 L/hr cooling'
      },
      {
        label: 'Voltas 60/120 FSS 120 Litre Water Cooler',
        href: '/products/voltas-60-120-fss-120-litre-water-cooler',
        note: 'Compare larger 120 L storage'
      },
      {
        label: 'Voltas 150/150 FSS 150 Litre Water Cooler',
        href: '/products/voltas-150-150-fss-150-litre-water-cooler',
        note: 'Compare heavy-duty 150 L/hr capacity'
      }
    ]
  },
  {
    slug: 'voltas-60-120-fss-120-litre-water-cooler',
    name: 'Voltas 60/120 FSS 120 Litre Water Cooler',
    cardTitle: 'Voltas 60/120 FSS',
    cardSummary: '120 L storage · 60 L/hr cooling · SS 304 tank.',
    cardCta: 'View Specs',
    brand: 'Voltas',
    brandSupplyNote: 'Voltas commercial water cooler supplied and installed by AXA Industries.',
    category: 'Commercial Water Coolers',
    categorySlug: 'commercial-water-coolers',
    accent: 'cyan',
    eyebrow: 'Commercial Water Coolers (Voltas)',
    h1: 'Voltas 60/120 FSS 120 Litre Water Cooler',
    subheading: '60 L/hr cooling · 120 L storage · Made for high-footfall spaces.',
    intro:
      'Engineered for high-footfall spaces, this 120 L cooler chills 60 litres every hour with an energy-efficient tropicalized compressor. Supplied and installed by AXA Industries.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: true,
    warrantyBadgeLabel: '1-Year On-Site Warranty (supplier stated)',
    trustBadges: [
      '1-Year On-Site Warranty (supplier stated)',
      'ISO 9001:2015 Certified Supply',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { text: '60 L/hr cooling' },
      { text: '120 L SS 304 tank' },
      { text: '2 ergonomic faucets' },
      { text: 'Energy-saving tropicalized compressor' },
      { text: 'In-situ PUF insulation for power cuts' },
      { text: '1-year on-site warranty' }
    ],
    specs: [
      { label: 'Cooling Capacity', value: '60 L/hr' },
      { label: 'Storage', value: '120 L SS 304' },
      { label: 'Taps', value: '2 Ergonomic Faucets' },
      {
        label: 'Compressor',
        value: 'Energy-Saving Tropicalized (supplier states up to 40% electricity saving)'
      },
      { label: 'Insulation', value: 'In-Situ PUF (helps during power cuts)' },
      { label: 'Warranty', value: '1-Year On-Site (as stated by supplier)' }
    ],
    tbcFields: ['dimensions', 'weight', 'power'],
    bestFor: ['High-footfall institutions', 'Schools', 'Offices', 'Hospitals', 'Canteens'],
    seoGuideHeading: 'Why choose a 120 litre water cooler with 60 L/hr cooling?',
    seoGuideCopy:
      'A 120 litre storage tank with 60 L/hr cooling suits locations where many people draw water in short breaks — schools, colleges, hospitals, and large offices. Storage covers the rush, while the cooling capacity refills the chilled reserve quickly. The SS 304 tank keeps water hygienic, in-situ PUF insulation helps retain temperature during power cuts, and the energy-saving tropicalized compressor is built for hot Indian conditions. For smaller teams, compare the Voltas 40/80 FSS; for peak industrial demand, see the Voltas 150/150 FSS.',
    faqs: [
      {
        q: 'What is the capacity of the Voltas 60/120 FSS?',
        a: 'It cools 60 litres per hour and stores 120 litres in an SS 304 tank with 2 ergonomic faucets.'
      },
      {
        q: 'Is it energy efficient?',
        a: 'It uses an energy-saving tropicalized compressor with in-situ PUF insulation; the supplier states savings of up to 40% electricity. Actual savings depend on usage and ambient conditions.'
      },
      {
        q: 'What warranty is included?',
        a: 'A 1-year on-site warranty is stated for this model. Confirm terms in your quotation.'
      },
      {
        q: 'What is the price of the Voltas 60/120 FSS?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current pricing with supply and installation.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300085/axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-1.jpg',
        publicId: 'axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-1',
        file: 'voltas-60-120-fss-120-litre-water-cooler-1.jpg',
        alt: 'Voltas 60/120 FSS 120 litre commercial water cooler front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300087/axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-2.jpg',
        publicId: 'axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-2',
        file: 'voltas-60-120-fss-120-litre-water-cooler-2.jpg',
        alt: 'Voltas 120 litre SS 304 water cooler with two faucets',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300089/axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-3.jpg',
        publicId: 'axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-3',
        file: 'voltas-60-120-fss-120-litre-water-cooler-3.jpg',
        alt: 'High capacity commercial water cooler for institutions',
        width: 512,
        height: 512,
        thumbnailOnly: true
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300090/axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-4.jpg',
        publicId: 'axa-products/voltas-60-120-fss-120-litre-water-cooler/voltas-60-120-fss-120-litre-water-cooler-4',
        file: 'voltas-60-120-fss-120-litre-water-cooler-4.jpg',
        alt: 'Voltas 60/120 water cooler side view supplied by AXA Industries',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: 'Voltas 60/120 FSS 120 Litre Water Cooler | 60 L/hr Cooling | AXA Industries',
      metaDescription:
        'Voltas 60/120 FSS commercial water cooler: 60 L/hr cooling, 120 L SS 304 tank, energy-saving tropicalized compressor, 1-year on-site warranty. Get a quote from AXA Industries.',
      primaryKeyword: 'Voltas 120 litre water cooler'
    },
    relatedLinks: [
      {
        label: 'Voltas 40/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-40-80-fss-80-litre-water-cooler',
        note: 'Compare steady 40 L/hr cooling'
      },
      {
        label: 'Voltas 60/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-60-80-fss-80-litre-water-cooler',
        note: 'Compare compact 80 L fast-cooling'
      },
      {
        label: 'Voltas 150/150 FSS 150 Litre Water Cooler',
        href: '/products/voltas-150-150-fss-150-litre-water-cooler',
        note: 'Compare heavy-duty 150 L/hr capacity'
      }
    ]
  },
  {
    slug: 'voltas-60-80-fss-80-litre-water-cooler',
    name: 'Voltas 60/80 FSS 80 Litre Water Cooler',
    cardTitle: 'Voltas 60/80 FSS',
    cardSummary: '80 L storage · fast 60 L/hr cooling · SS 304 tank.',
    cardCta: 'View Specs',
    brand: 'Voltas',
    brandSupplyNote: 'Voltas commercial water cooler supplied and installed by AXA Industries.',
    category: 'Commercial Water Coolers',
    categorySlug: 'commercial-water-coolers',
    accent: 'cyan',
    eyebrow: 'Commercial Water Coolers (Voltas)',
    h1: 'Voltas 60/80 FSS 80 Litre Fast-Cooling Water Cooler',
    subheading: 'Faster 60 L/hr cooling in a compact 80 L body.',
    intro:
      'Combines an 80 L stainless steel storage tank with a faster 60 L/hr cooling rate to keep up with back-to-back breaks in busy hallways and institutions. Supplied and installed by AXA Industries.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: true,
    warrantyBadgeLabel: '1-Year Warranty (supplier stated)',
    trustBadges: [
      '1-Year Warranty (supplier stated)',
      'ISO 9001:2015 Certified Supply',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { text: '60 L/hr cooling' },
      { text: '80 L SS 304 tank' },
      { text: '2 stainless steel taps' },
      { text: 'In-situ PUF insulation' },
      { text: 'Eco-friendly refrigerant' },
      { text: 'Corrosion-resistant body' },
      { text: '1-year warranty' }
    ],
    specs: [
      { label: 'Cooling Capacity', value: '60 L/hr (fast-cooling)' },
      { label: 'Storage', value: '80 L SS 304' },
      { label: 'Taps', value: '2 Stainless Steel' },
      { label: 'Insulation', value: 'In-Situ PUF' },
      { label: 'Refrigerant', value: 'Eco-Friendly' },
      { label: 'Body', value: 'Corrosion-Resistant' },
      { label: 'Warranty', value: '1 Year (as stated by supplier)' }
    ],
    tbcFields: ['dimensions', 'weight', 'power', 'refrigerantType'],
    bestFor: ['Busy hallways', 'Schools', 'Colleges', 'Offices', 'Institutions with back-to-back breaks'],
    seoGuideHeading: '40/80 vs 60/80: which 80 litre water cooler do you need?',
    seoGuideCopy:
      'Both models store 80 litres; the difference is cooling speed. The Voltas 40/80 FSS cools 40 L/hr for steady, moderate demand, while the Voltas 60/80 FSS cools 60 L/hr and recovers faster after heavy draw-off during breaks. Choose the 60/80 if queues form at peak times or ambient temperatures are high. Both use SS 304 storage tanks, stainless steel taps, and in-situ PUF insulation for hygiene and temperature retention.',
    faqs: [
      {
        q: 'How is the 60/80 different from the 40/80?',
        a: 'Both store 80 litres, but the 60/80 cools 60 L/hr instead of 40 L/hr, so chilled water recovers faster during peak usage.'
      },
      {
        q: 'What tank material is used?',
        a: 'An 80 L SS 304 stainless steel storage tank with 2 stainless steel taps and in-situ PUF insulation.'
      },
      {
        q: 'Does it have a warranty?',
        a: 'Yes, a 1-year warranty is stated for this model. Confirm terms in your quotation.'
      },
      {
        q: 'What is the price of the Voltas 60/80 FSS?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current pricing with supply and installation.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300093/axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-2.jpg',
        publicId: 'axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-2',
        file: 'voltas-60-80-fss-80-litre-water-cooler-2.jpg',
        alt: 'Voltas 60/80 FSS 80 litre fast cooling water cooler front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300092/axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-1.jpg',
        publicId: 'axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-1',
        file: 'voltas-60-80-fss-80-litre-water-cooler-1.jpg',
        alt: 'Voltas 80 litre SS 304 water cooler with stainless steel taps',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300094/axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-3.jpg',
        publicId: 'axa-products/voltas-60-80-fss-80-litre-water-cooler/voltas-60-80-fss-80-litre-water-cooler-3',
        file: 'voltas-60-80-fss-80-litre-water-cooler-3.jpg',
        alt: 'Fast cooling commercial water cooler for schools and offices',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: 'Voltas 60/80 FSS 80 Litre Fast-Cooling Water Cooler | AXA Industries',
      metaDescription:
        'Voltas 60/80 FSS fast-cooling water cooler: 60 L/hr cooling with 80 L SS 304 tank, 2 SS taps, PUF insulation and 1-year warranty. Get a quote from AXA Industries.',
      primaryKeyword: 'Voltas 60/80 water cooler'
    },
    relatedLinks: [
      {
        label: 'Voltas 40/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-40-80-fss-80-litre-water-cooler',
        note: 'Compare steady 40 L/hr cooling'
      },
      {
        label: 'Voltas 60/120 FSS 120 Litre Water Cooler',
        href: '/products/voltas-60-120-fss-120-litre-water-cooler',
        note: 'Compare larger 120 L storage'
      },
      {
        label: 'Voltas 150/150 FSS 150 Litre Water Cooler',
        href: '/products/voltas-150-150-fss-150-litre-water-cooler',
        note: 'Compare heavy-duty 150 L/hr capacity'
      }
    ]
  },
  {
    slug: 'voltas-150-150-fss-150-litre-water-cooler',
    name: 'Voltas 150/150 FSS 150 Litre Water Cooler',
    cardTitle: 'Voltas 150/150 FSS',
    cardSummary: '150 L storage · 150 L/hr cooling · heavy-duty.',
    cardCta: 'View Specs',
    brand: 'Voltas',
    brandSupplyNote: 'Voltas commercial water cooler supplied and installed by AXA Industries.',
    category: 'Commercial Water Coolers',
    categorySlug: 'commercial-water-coolers',
    accent: 'cyan',
    eyebrow: 'Commercial Water Coolers (Voltas)',
    h1: 'Voltas 150/150 FSS 150 Litre Heavy-Duty Water Cooler',
    subheading: '150 L/hr cooling · 150 L storage · Built for peak summer demand.',
    intro:
      'High-output commercial water cooler built for peak summer demand in large schools, factories, and canteens — storing 150 L of chilled water and cooling 150 L every hour. Supplied and installed by AXA Industries.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: true,
    warrantyBadgeLabel: '1-Year Warranty (supplier stated)',
    trustBadges: [
      '1-Year Warranty (supplier stated)',
      'ISO 9001:2015 Certified Supply',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { text: '150 L/hr cooling' },
      { text: '150 L SS 304 tank' },
      { text: '2 heavy-duty stainless steel taps' },
      { text: 'Tropicalized rotary/reciprocating compressor' },
      { text: 'Deep stainless steel drip trough' },
      { text: '1-year warranty' }
    ],
    specs: [
      { label: 'Cooling Capacity', value: '150 L/hr' },
      { label: 'Storage', value: '150 L SS 304' },
      { label: 'Taps', value: '2 Heavy-Duty Stainless Steel' },
      { label: 'Compressor', value: 'Tropicalized Rotary/Reciprocating' },
      { label: 'Drip Trough', value: 'Deep Stainless Steel' },
      { label: 'Warranty', value: '1 Year (as stated by supplier)' }
    ],
    tbcFields: ['dimensions', 'weight', 'power'],
    bestFor: ['Large schools', 'Factories', 'Canteens', 'High-demand institutions'],
    seoGuideHeading: 'When do you need a 150 litre heavy-duty water cooler?',
    seoGuideCopy:
      'A 150/150 water cooler is built for locations where hundreds of people need chilled water through the day — large schools, factories, and canteens. With 150 L storage and 150 L/hr cooling, it handles peak summer draw-off without running warm. The SS 304 tank and heavy-duty stainless steel taps are made for continuous institutional use, and the deep stainless steel drip trough keeps the area clean. For medium demand, compare the Voltas 60/120 FSS.',
    faqs: [
      {
        q: 'What is the capacity of the Voltas 150/150 FSS?',
        a: 'It cools 150 litres per hour and stores 150 litres in an SS 304 tank with 2 heavy-duty stainless steel taps.'
      },
      {
        q: 'Where is this model best used?',
        a: 'Large schools, factories, canteens, and other high-demand locations with peak summer usage.'
      },
      {
        q: 'What warranty is included?',
        a: 'A 1-year warranty is stated for this model. Confirm terms in your quotation.'
      },
      {
        q: 'What is the price of the Voltas 150/150 FSS?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current pricing with supply and installation.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300095/axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-1.jpg',
        publicId: 'axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-1',
        file: 'voltas-150-150-fss-150-litre-water-cooler-1.jpg',
        alt: 'Voltas 150/150 FSS 150 litre heavy duty water cooler front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300096/axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-2.jpg',
        publicId: 'axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-2',
        file: 'voltas-150-150-fss-150-litre-water-cooler-2.jpg',
        alt: 'Voltas 150 litre SS 304 water cooler with heavy duty taps',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300098/axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-3.jpg',
        publicId: 'axa-products/voltas-150-150-fss-150-litre-water-cooler/voltas-150-150-fss-150-litre-water-cooler-3',
        file: 'voltas-150-150-fss-150-litre-water-cooler-3.jpg',
        alt: 'Industrial commercial water cooler for factories and canteens',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: 'Voltas 150/150 FSS 150 Litre Heavy-Duty Water Cooler | AXA Industries',
      metaDescription:
        'Voltas 150/150 FSS heavy-duty water cooler: 150 L/hr cooling, 150 L SS 304 tank, 2 heavy-duty SS taps, 1-year warranty. Supply & installation by AXA Industries.',
      primaryKeyword: 'Voltas 150 litre water cooler'
    },
    relatedLinks: [
      {
        label: 'Voltas 60/120 FSS 120 Litre Water Cooler',
        href: '/products/voltas-60-120-fss-120-litre-water-cooler',
        note: 'Compare medium-high 120 L storage'
      },
      {
        label: 'Voltas 60/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-60-80-fss-80-litre-water-cooler',
        note: 'Compare compact 60 L/hr fast-cooling'
      },
      {
        label: 'Voltas 40/80 FSS 80 Litre Water Cooler',
        href: '/products/voltas-40-80-fss-80-litre-water-cooler',
        note: 'Compare steady 40 L/hr cooling'
      }
    ]
  },
  {
    slug: 'axa-sanitary-napkin-vending-machine-60-pads',
    name: 'AXA Sanitary Napkin Vending Machine 60 Pads',
    cardTitle: 'AXA Vending Machine 60 Pads',
    cardSummary: 'Automatic coin-operated · stock viewing window.',
    cardCta: 'View Specs',
    brand: 'AXA Industries',
    category: 'Sanitary Napkin Vending Machines',
    categorySlug: 'sanitary-napkin-vending',
    accent: 'blue',
    eyebrow: 'Sanitary Napkin Vending Machines',
    h1: 'AXA Sanitary Napkin Vending Machine — 60 Pads',
    subheading: 'Automatic coin-operated dispensing with a clear stock viewing window.',
    intro:
      'An automatic, coin-operated sanitary napkin vending machine with 60-pad capacity, digital display, and a front vertical transparent viewing window so staff can check stock at a glance. Wall-mounted powder-coated metal body with rounded corners in a white & pink floral finish.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: false,
    trustBadges: [
      'Made in India',
      'ISO 9001:2015 Certified Manufacturing',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { title: 'Capacity', text: '60 sanitary pads' },
      { title: 'Operation', text: 'Automatic, coin-operated with digital display' },
      { title: 'Stock Indicator', text: 'Front vertical transparent viewing window' },
      {
        title: 'Body',
        text: 'Powder-coated metal with rounded corners (white & pink floral finish)'
      },
      { title: 'Mounting', text: 'Wall-mounted' }
    ],
    specs: [
      { label: 'Capacity', value: '60 Pads' },
      { label: 'Operation', value: 'Automatic Coin-Operated' },
      { label: 'Display', value: 'Digital' },
      { label: 'Stock Indicator', value: 'Front Vertical Viewing Window' },
      { label: 'Body', value: 'Powder-Coated Metal (White & Pink Floral Finish)' },
      { label: 'Mount', value: 'Wall-Mounted' }
    ],
    tbcFields: ['coinDenomination', 'upi', 'battery', 'dimensions', 'warranty'],
    bestFor: ['Schools', 'Colleges', 'Offices', 'Hospitals', 'Hostels', 'Public washrooms'],
    seoGuideHeading: 'Why choose a 60-pad sanitary napkin vending machine?',
    seoGuideCopy:
      'A 60-pad sanitary napkin vending machine balances capacity and refill frequency for medium-usage washrooms in schools, colleges, and offices. The transparent viewing window makes stock checks instant, the digital display guides users, and the wall-mounted powder-coated body keeps the machine compact and durable. For higher footfall, compare the 100-pad model; for combined dispensing and disposal, see the AXA 2-in-1 combo machine.',
    faqs: [
      {
        q: 'How many pads does this machine hold?',
        a: 'It holds 60 sanitary pads and dispenses automatically with coin operation and a digital display.'
      },
      {
        q: 'How can staff check stock?',
        a: 'Through the front vertical transparent viewing window, without opening the machine.'
      },
      {
        q: 'Is it wall-mounted?',
        a: 'Yes, it is a wall-mounted powder-coated metal machine with rounded corners.'
      },
      {
        q: 'What is the price of the 60-pad vending machine?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current factory pricing and bulk rates.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300100/axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-1.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-1',
        file: 'axa-sanitary-napkin-vending-machine-60-pads-1.jpg',
        alt: 'AXA 60 pad sanitary napkin vending machine front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300102/axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-2.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-2',
        file: 'axa-sanitary-napkin-vending-machine-60-pads-2.jpg',
        alt: 'Automatic coin operated sanitary napkin dispenser with viewing window',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300104/axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-3.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-3',
        file: 'axa-sanitary-napkin-vending-machine-60-pads-3.jpg',
        alt: 'White and pink floral sanitary napkin vending machine wall mounted',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300105/axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-4.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-60-pads/axa-sanitary-napkin-vending-machine-60-pads-4',
        file: 'axa-sanitary-napkin-vending-machine-60-pads-4.jpg',
        alt: 'AXA sanitary napkin vending machine 60 pads side view',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: '60 Pad Sanitary Napkin Vending Machine | Automatic Coin Operated | AXA Industries',
      metaDescription:
        'AXA 60-pad automatic sanitary napkin vending machine with coin operation, digital display, stock viewing window and wall-mounted powder-coated body. Get a quote.',
      primaryKeyword: '60 pad sanitary napkin vending machine'
    },
    relatedLinks: [
      {
        label: 'AXA Sanitary Napkin Vending Machine 100 Pads',
        href: '/products/axa-sanitary-napkin-vending-machine-100-pads',
        note: 'High capacity with lockable stock & first aid box'
      },
      {
        label: 'AXA 2-in-1 Combo Machine',
        href: '/products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine',
        note: '50-pad vending + 80 pads/day disposal'
      },
      {
        label: 'AXA AutoVend 50 Vending Machine',
        href: '/products/axa-autovend-50-sanitary-napkin-vending-machine',
        note: 'Main 50-pad sanitary napkin vending range'
      },
      {
        label: 'Sanitary Napkin Vending Guide',
        href: '/sanitary-napkin-vending-machine',
        note: 'Compare institutional vending machine options'
      }
    ]
  },
  {
    slug: 'axa-sanitary-napkin-vending-machine-100-pads',
    name: 'AXA Sanitary Napkin Vending Machine 100 Pads',
    cardTitle: 'AXA Vending Machine 100 Pads',
    cardSummary: 'High capacity · lockable stock + first aid box.',
    cardCta: 'View Specs',
    brand: 'AXA Industries',
    category: 'Sanitary Napkin Vending Machines',
    categorySlug: 'sanitary-napkin-vending',
    accent: 'blue',
    eyebrow: 'Sanitary Napkin Vending Machines',
    h1: 'AXA Sanitary Napkin Vending Machine — 100 Pads',
    subheading: 'High-capacity dispensing with lockable stock and emergency first aid storage.',
    intro:
      'A high-capacity automatic sanitary napkin vending machine with 100-pad vending capacity, separate lockable pad stock and emergency first aid box, twin front viewing windows, and coin-operated or push-button operation with digital display. Powder-coated metal body in a pink floral finish.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: false,
    trustBadges: [
      'Made in India',
      'ISO 9001:2015 Certified Manufacturing',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { title: 'Vending Capacity', text: '100 sanitary pads' },
      { title: 'Built-In Storage', text: 'Separate lockable pad stock & emergency first aid box' },
      {
        title: 'Operation',
        text: 'Automatic (coin-operated / push-button option) with digital display'
      },
      { title: 'Stock Indicator', text: 'Twin front vertical viewing windows' },
      { title: 'Body', text: 'Powder-coated metal (pink floral finish)' }
    ],
    specs: [
      { label: 'Capacity', value: '100 Pads' },
      { label: 'Storage', value: 'Lockable Pad Stock + First Aid Box' },
      { label: 'Operation', value: 'Automatic Coin / Push-Button' },
      { label: 'Display', value: 'Digital' },
      { label: 'Stock Indicator', value: 'Twin Viewing Windows' },
      { label: 'Body', value: 'Powder-Coated Metal (Pink Floral Finish)' }
    ],
    tbcFields: ['mount', 'coinDenomination', 'upi', 'battery', 'dimensions', 'warranty'],
    bestFor: ['High-usage schools', 'Colleges', 'Hospitals', 'Factories', 'Public washrooms'],
    seoGuideHeading: 'Who needs a 100-pad sanitary napkin vending machine?',
    seoGuideCopy:
      'High-footfall washrooms need higher vending capacity to avoid stock-outs between refills. The AXA 100-pad machine holds 100 pads for dispensing plus separate lockable stock storage, so refills are quick and secure. Twin viewing windows show stock levels at a glance, and the built-in emergency first aid box adds practical value for institutions. Coin-operated and push-button options let facilities choose paid or free dispensing. For medium usage, compare the 60-pad model.',
    faqs: [
      {
        q: 'How many pads does the 100-pad machine hold?',
        a: 'It vends 100 sanitary pads and also has separate lockable pad stock storage plus an emergency first aid box.'
      },
      {
        q: 'Can it dispense free of cost?',
        a: 'It supports automatic coin-operated operation and a push-button option, so facilities can choose paid or free dispensing.'
      },
      {
        q: 'How is stock checked?',
        a: 'Through twin front vertical viewing windows, without opening the machine.'
      },
      {
        q: 'What is the price of the 100-pad vending machine?',
        a: 'Request a quote on WhatsApp at +91 85951 56873 for current factory pricing and bulk rates.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300107/axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-1.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-1',
        file: 'axa-sanitary-napkin-vending-machine-100-pads-1.jpg',
        alt: 'AXA 100 pad sanitary napkin vending machine front view',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300108/axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-2.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-2',
        file: 'axa-sanitary-napkin-vending-machine-100-pads-2.jpg',
        alt: 'High capacity automatic sanitary napkin dispenser twin viewing windows',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300109/axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-3.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-3',
        file: 'axa-sanitary-napkin-vending-machine-100-pads-3.jpg',
        alt: 'Pink floral sanitary napkin vending machine with lockable storage',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300110/axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-4.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-4',
        file: 'axa-sanitary-napkin-vending-machine-100-pads-4.jpg',
        alt: 'AXA 100 pads vending machine digital display',
        width: 1600,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300112/axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-5.jpg',
        publicId: 'axa-products/axa-sanitary-napkin-vending-machine-100-pads/axa-sanitary-napkin-vending-machine-100-pads-5',
        file: 'axa-sanitary-napkin-vending-machine-100-pads-5.jpg',
        alt: 'Sanitary napkin vending machine with first aid box by AXA Industries',
        width: 1600,
        height: 1600
      }
    ],
    seo: {
      title: '100 Pad Sanitary Napkin Vending Machine | Coin / Push Button | AXA Industries',
      metaDescription:
        'AXA 100-pad automatic sanitary napkin vending machine with lockable pad stock, first aid box, twin viewing windows and digital display. Get a quote from AXA Industries.',
      primaryKeyword: '100 pad sanitary napkin vending machine'
    },
    relatedLinks: [
      {
        label: 'AXA Sanitary Napkin Vending Machine 60 Pads',
        href: '/products/axa-sanitary-napkin-vending-machine-60-pads',
        note: 'Medium capacity with viewing window'
      },
      {
        label: 'AXA 2-in-1 Combo Machine',
        href: '/products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine',
        note: '50-pad vending + 80 pads/day disposal'
      },
      {
        label: 'AXA AutoVend 50 Vending Machine',
        href: '/products/axa-autovend-50-sanitary-napkin-vending-machine',
        note: 'Main 50-pad sanitary napkin vending range'
      },
      {
        label: 'Sanitary Napkin Vending Guide',
        href: '/sanitary-napkin-vending-machine',
        note: 'Compare institutional vending machine options'
      }
    ]
  },
  {
    slug: 'axa-cigarette-vending-machine',
    name: 'AXA Cigarette Vending Machine',
    cardTitle: 'AXA Cigarette Vending Machine',
    cardSummary: '60–70 boxes · single-stick & box · notes + UPI.',
    cardCta: 'Request Quote',
    brand: 'AXA Industries',
    category: 'Vending Machines',
    categorySlug: 'vending-machines',
    accent: 'slate',
    eyebrow: 'Vending Machines',
    h1: 'AXA Cigarette Vending Machine',
    subheading: 'Automated single-stick and full-box dispensing with note and UPI payments.',
    intro:
      'Automated red-and-black steel dispenser for single cigarettes or full boxes. Built for 24/7 counter or wall-adjacent operation at licensed retail outlets.',
    price: null,
    currency: 'INR',
    gstNote: 'Price on request. GST extra as applicable.',
    quoteOnly: true,
    hasStatedWarranty: false,
    trustBadges: [
      'Made in India',
      'ISO 9001:2015 Certified Manufacturing',
      'Pan-India Delivery',
      'Request Quote'
    ],
    highlights: [
      { title: 'Capacity', text: '60–70 boxes' },
      { title: 'Dispensing', text: 'Single-stick and box-compatible spiral coils' },
      { title: 'Payments', text: 'Note acceptance and UPI' },
      { title: 'Security', text: 'Heavy-duty steel cabinet with multi-lock access' }
    ],
    specs: [
      { label: 'Capacity', value: '60–70 Boxes' },
      { label: 'Dispensing', value: 'Spiral Coils (Single-Stick & Box)' },
      { label: 'Payments', value: 'Notes + UPI' },
      { label: 'Cabinet', value: 'Heavy-Duty Steel, Multi-Lock' },
      { label: 'Operation', value: '24/7 Counter / Wall-Adjacent' }
    ],
    tbcFields: ['dimensions', 'weight', 'power', 'warranty'],
    bestFor: ['Licensed retail counters (legal-age, licensed sale only)'],
    seoGuideHeading: 'How does a cigarette vending machine work?',
    seoGuideCopy:
      'A cigarette vending machine stores cigarette boxes in spiral-coil channels and dispenses either a full box or a single stick after payment. The AXA machine accepts cash notes and UPI, holds 60–70 boxes, and uses a heavy-duty steel cabinet with multi-lock access to protect stock and cash during 24/7 counter operation. Retailers must hold the required licences and follow all applicable tobacco sale regulations, including age restrictions.',
    faqs: [
      {
        q: 'Can the machine dispense single cigarettes and full boxes?',
        a: 'Yes, its spiral coils are compatible with both single-stick and full-box dispensing, with 60–70 box capacity.'
      },
      {
        q: 'What payments does it accept?',
        a: 'Note acceptance and UPI payments.'
      },
      {
        q: 'How secure is the machine?',
        a: 'It has a heavy-duty steel cabinet with multi-lock access, built for 24/7 counter or wall-adjacent operation.'
      },
      {
        q: 'What is the price of the AXA cigarette vending machine?',
        a: 'This is a quote-only B2B product for licensed retailers. Request a quote on WhatsApp at +91 85951 56873.'
      }
    ],
    images: [
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300119/axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-1.jpg',
        publicId: 'axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-1',
        file: 'axa-cigarette-vending-machine-1.jpg',
        alt: 'AXA cigarette vending machine red and black steel dispenser',
        width: 1200,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300120/axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-2.jpg',
        publicId: 'axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-2',
        file: 'axa-cigarette-vending-machine-2.jpg',
        alt: 'Automated cigarette vending machine with UPI payment front view',
        width: 1200,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300122/axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-3.jpg',
        publicId: 'axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-3',
        file: 'axa-cigarette-vending-machine-3.jpg',
        alt: 'Single stick and box cigarette dispenser machine by AXA Industries',
        width: 1200,
        height: 1600
      },
      {
        url: 'https://res.cloudinary.com/j0f3i5re/image/upload/v1798300124/axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-4.jpg',
        publicId: 'axa-products/axa-cigarette-vending-machine/axa-cigarette-vending-machine-4',
        file: 'axa-cigarette-vending-machine-4.jpg',
        alt: 'Heavy duty steel cigarette vending machine side view',
        width: 1200,
        height: 1600
      }
    ],
    seo: {
      title: 'Cigarette Vending Machine | Single Stick & Box Dispenser with UPI | AXA Industries',
      metaDescription:
        'AXA cigarette vending machine for licensed retail: 60–70 box capacity, single-stick & box spiral dispensing, note acceptance and UPI, heavy-duty steel cabinet. Request a quote.',
      primaryKeyword: 'cigarette vending machine'
    },
    relatedLinks: [
      {
        label: 'All AXA Industries Products',
        href: '/products',
        note: 'Browse the complete commercial equipment catalogue'
      },
      {
        label: 'AXA 2-in-1 Combo Machine',
        href: '/products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine',
        note: 'Explore AXA automated vending range'
      }
    ],
    complianceNotice:
      'For licensed retail sale only. Tobacco products are harmful to health.'
  }
];

export const NEW_PRODUCTS_BY_SLUG = new Map<string, NewProductData>(
  NEW_PRODUCTS.map((product) => [product.slug, product])
);

export const NEW_PRODUCT_SLUGS = new Set(NEW_PRODUCTS.map((p) => p.slug));

export const NEW_PRODUCT_CATEGORIES: {
  slug: NewProductCategorySlug;
  title: string;
  description: string;
  filterTerm: string;
}[] = [
  {
    slug: 'combo-machines',
    title: 'Sanitary Napkin Vending & Incinerator Combo',
    description: 'Space-saving wall-mounted units combining fresh pad dispensing and hygienic disposal.',
    filterTerm: 'Combo'
  },
  {
    slug: 'commercial-water-coolers',
    title: 'Commercial Water Coolers (Voltas)',
    description:
      'SS 304 tank commercial water coolers from 80 L to 150 L, supplied and installed by AXA Industries.',
    filterTerm: 'Water Cooler'
  },
  {
    slug: 'sanitary-napkin-vending',
    title: 'Sanitary Napkin Vending Machines',
    description: 'Automatic and manual pad dispensers for schools, colleges, offices, and hospitals.',
    filterTerm: 'Sanitary Napkin'
  },
  {
    slug: 'vending-machines',
    title: 'Vending Machines',
    description: 'Automated specialty vending equipment for commercial and licensed retail use.',
    filterTerm: 'Cigarette'
  }
];

export function buildWhatsAppQuoteUrl(productName: string): string {
  const message = encodeURIComponent(`Hi, I want a quote for ${productName}`);
  return `https://wa.me/918595156873?text=${message}`;
}
