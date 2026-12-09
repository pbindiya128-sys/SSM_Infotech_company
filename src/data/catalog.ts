export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  condition: 'New' | 'Refurbished';
  processor: string;
  processorFamily: string;
  ram: string;
  ramGb: number;
  storage: string;
  storageGb: number;
  display: string;
  graphics: string;
  battery: string;
  weight: string;
  os: string;
  priceInr: number;
  wholesaleMinQty: number;
  availability: string;
  featured: boolean;
  image: string;
  gallery: string[];
  highlights: string[];
  description: string;
  isDemo: boolean;
}

export const BRAND_INFO = {
  name: 'SSM INFOTECH',
  instagramHandle: '@ssm_infotech',
  instagramUrl: 'https://www.instagram.com/ssm_infotech/',
  location: 'Moradabad, India',
  // Editable placeholders — replace with verified company details before launch
  phonePlaceholder: '+91 [PHONE PLACEHOLDER]',
  whatsappPlaceholder: 'https://wa.me/910000000000',
  whatsappLabelPlaceholder: '+91 [WHATSAPP PLACEHOLDER]',
  emailPlaceholder: 'sales@[ssm-infotech-placeholder].in',
  addressPlaceholder: '[Showroom / Office Street Address Placeholder], Moradabad, Uttar Pradesh, India',
  hoursPlaceholder: '[Business Hours Placeholder, e.g., Mon–Sat · 10:00 AM – 7:30 PM]',
} as const;

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'placeholder-1',
    quote:
      '[Sample Placeholder Quote] — Replace this slot with a verified customer review describing laptop quality, pricing clarity, and support from SSM INFOTECH.',
    author: '[Customer Name Placeholder]',
    role: '[Role / Business Type Placeholder, e.g., Retail Buyer — Moradabad]',
    tag: 'Sample Placeholder · New Laptop Purchase',
  },
  {
    id: 'placeholder-2',
    quote:
      '[Sample Placeholder Quote] — Replace this slot with verified feedback from an enterprise or institutional client regarding refurbished fleet condition and delivery.',
    author: '[Organization Contact Placeholder]',
    role: '[Company / Institute Placeholder]',
    tag: 'Sample Placeholder · Refurbished Fleet',
  },
  {
    id: 'placeholder-3',
    quote:
      '[Sample Placeholder Quote] — Replace this slot with a verified wholesale partner review highlighting bulk pricing consistency and responsive sales coordination.',
    author: '[Reseller Partner Placeholder]',
    role: '[Dealer / IT Partner Placeholder]',
    tag: 'Sample Placeholder · Wholesale Partner',
  },
];

// Fallback demo catalogue (mirrors server/db.js seed data so the UI stays functional even offline/static)
export const DEMO_CATALOG: Product[] = [
  {
    id: 'ssm-demo-01',
    slug: 'dell-xps-14-pro-demo',
    name: 'XPS 14 Ultra Creator (Demo Listing)',
    brand: 'Dell',
    category: 'Ultrabook',
    condition: 'New',
    processor: 'Intel Core Ultra 7 155H',
    processorFamily: 'Intel Core Ultra',
    ram: '16GB LPDDR5x',
    ramGb: 16,
    storage: '512GB NVMe SSD',
    storageGb: 512,
    display: '14.5" 3.2K OLED Anti-Reflective',
    graphics: 'Intel Arc Graphics',
    battery: 'Up to 14 hrs (69.5Wh)',
    weight: '1.68 kg',
    os: 'Windows 11 Pro',
    priceInr: 124999,
    wholesaleMinQty: 5,
    availability: 'Demo Status — Enquire for Live Stock',
    featured: true,
    image: '/images/laptop-pro-silver.jpg',
    gallery: ['/images/laptop-pro-silver.jpg', '/images/laptop-creator-oled.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'CNC-machined aluminum chassis with InfinityEdge display',
      'Factory-sealed configuration (illustrative demo specs)',
      'Bulk corporate deployment options available',
    ],
    description:
      'Illustrative demo listing representing flagship new ultrabooks for executives, developers, and creative studios. Contact SSM INFOTECH for verified live pricing and Moradabad availability.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-02',
    slug: 'thinkpad-t14-gen3-refurb-demo',
    name: 'ThinkPad T14 Business Edition (Demo Listing)',
    brand: 'Lenovo',
    category: 'Business',
    condition: 'Refurbished',
    processor: 'Intel Core i7 12th Gen',
    processorFamily: 'Intel Core i7',
    ram: '16GB DDR4',
    ramGb: 16,
    storage: '512GB Gen4 SSD',
    storageGb: 512,
    display: '14" FHD IPS Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Multi-point Tested Health Check',
    weight: '1.36 kg',
    os: 'Windows 11 Pro',
    priceInr: 34500,
    wholesaleMinQty: 10,
    availability: 'Demo Status — Wholesale & Single Unit',
    featured: true,
    image: '/images/laptop-business-slate.jpg',
    gallery: ['/images/laptop-business-slate.jpg', '/images/laptop-refurb-classic.jpg', '/images/laptop-wholesale-fleet.jpg'],
    highlights: [
      'Quality-tested enterprise keyboard, ports, thermal & display check',
      'Ideal for IT teams, students, and office bulk procurement',
      'Illustrative demo price — request current wholesale slab',
    ],
    description:
      'Illustrative demo listing showcasing SSM INFOTECH quality-tested refurbished corporate laptops engineered for reliability and value.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-03',
    slug: 'hp-elitebook-840-g9-refurb-demo',
    name: 'EliteBook 840 Enterprise (Demo Listing)',
    brand: 'HP',
    category: 'Business',
    condition: 'Refurbished',
    processor: 'Intel Core i5 12th Gen',
    processorFamily: 'Intel Core i5',
    ram: '16GB DDR5',
    ramGb: 16,
    storage: '512GB NVMe SSD',
    storageGb: 512,
    display: '14" WUXGA IPS Micro-Edge',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Diagnostic Verified Cell Health',
    weight: '1.36 kg',
    os: 'Windows 11 Pro',
    priceInr: 31900,
    wholesaleMinQty: 10,
    availability: 'Demo Status — Enquire for Bulk Lots',
    featured: true,
    image: '/images/laptop-refurb-classic.jpg',
    gallery: ['/images/laptop-refurb-classic.jpg', '/images/laptop-business-slate.jpg', '/images/laptop-pro-silver.jpg'],
    highlights: [
      'Sleek aluminum unibody tested for cosmetic and hardware grade',
      'Upgradeable memory and NVMe options on request',
      'Strong demand model for dealers and coaching centers',
    ],
    description:
      'Illustrative demo listing for refurbished HP EliteBook series — balancing sleek aesthetics, dependable performance, and accessible pricing.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-04',
    slug: 'macbook-pro-14-m3-new-demo',
    name: 'ProBook Studio M-Series 14 (Demo Listing)',
    brand: 'Apple',
    category: 'Creator',
    condition: 'New',
    processor: 'Apple M3 Pro 11-Core',
    processorFamily: 'Apple Silicon',
    ram: '18GB Unified Memory',
    ramGb: 18,
    storage: '512GB SSD',
    storageGb: 512,
    display: '14.2" Liquid Retina XDR',
    graphics: '14-Core Integrated GPU',
    battery: 'Up to 18 hrs',
    weight: '1.55 kg',
    os: 'macOS',
    priceInr: 168900,
    wholesaleMinQty: 3,
    availability: 'Demo Status — Order on Request',
    featured: true,
    image: '/images/laptop-creator-oled.jpg',
    gallery: ['/images/laptop-creator-oled.jpg', '/images/laptop-pro-silver.jpg', '/images/laptop-workstation-dark.jpg'],
    highlights: [
      'Studio-grade color accuracy and whisper-quiet thermals',
      'Ideal for video production, architecture, and iOS development',
      'Demo specification & placeholder price for catalogue preview',
    ],
    description:
      'Illustrative demo listing for flagship Apple Silicon workstations available through direct enquiry with SSM INFOTECH.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-05',
    slug: 'precision-5680-workstation-new-demo',
    name: 'Precision Workstation 5680 (Demo Listing)',
    brand: 'Dell',
    category: 'Workstation',
    condition: 'New',
    processor: 'Intel Core i9 13th Gen',
    processorFamily: 'Intel Core i9',
    ram: '32GB DDR5',
    ramGb: 32,
    storage: '1TB Gen4 NVMe SSD',
    storageGb: 1024,
    display: '16" FHD+ Pro Color Panel',
    graphics: 'NVIDIA RTX Ada Series',
    battery: '99.5Wh ExpressCharge',
    weight: '1.91 kg',
    os: 'Windows 11 Pro',
    priceInr: 189000,
    wholesaleMinQty: 3,
    availability: 'Demo Status — Enterprise Quote',
    featured: true,
    image: '/images/laptop-workstation-dark.jpg',
    gallery: ['/images/laptop-workstation-dark.jpg', '/images/laptop-creator-oled.jpg', '/images/laptop-wholesale-fleet.jpg'],
    highlights: [
      'Built for CAD, 3D rendering, AI workloads, and engineering teams',
      'Dual-fan vapor cooling and dual Thunderbolt ports',
      'Custom RAM/SSD enterprise sourcing on request',
    ],
    description:
      'Illustrative demo listing for heavy-duty mobile workstations. Request a tailored B2B quote for studio or engineering procurement.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-06',
    slug: 'latitude-5430-wholesale-lot-refurb-demo',
    name: 'Latitude 5430 Bulk Ready (Demo Listing)',
    brand: 'Dell',
    category: 'Wholesale Fleet',
    condition: 'Refurbished',
    processor: 'Intel Core i5 11th Gen',
    processorFamily: 'Intel Core i5',
    ram: '8GB DDR4',
    ramGb: 8,
    storage: '256GB NVMe SSD',
    storageGb: 256,
    display: '14" FHD Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Tested Standard Cycle',
    weight: '1.37 kg',
    os: 'Windows 11 Pro',
    priceInr: 24900,
    wholesaleMinQty: 10,
    availability: 'Demo Status — Bulk Lot Available on Enquiry',
    featured: true,
    image: '/images/laptop-wholesale-fleet.jpg',
    gallery: ['/images/laptop-wholesale-fleet.jpg', '/images/laptop-refurb-classic.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'Cost-effective refurbished standard for schools, startups, and resellers',
      'Pre-delivery QA checklist covering display, storage, battery, and ports',
      'Tiered wholesale pricing based on order quantity',
    ],
    description:
      'Illustrative demo listing tailored for resellers, institutions, and growing teams seeking dependable refurbished units in quantity.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-07',
    slug: 'asus-zenbook-14-oled-new-demo',
    name: 'ZenBook 14 OLED Air (Demo Listing)',
    brand: 'ASUS',
    category: 'Ultrabook',
    condition: 'New',
    processor: 'AMD Ryzen 7 8840HS',
    processorFamily: 'AMD Ryzen 7',
    ram: '16GB LPDDR5x',
    ramGb: 16,
    storage: '1TB NVMe SSD',
    storageGb: 1024,
    display: '14" 2.8K 120Hz OLED',
    graphics: 'AMD Radeon 780M',
    battery: '75Wh All-Day Cell',
    weight: '1.20 kg',
    os: 'Windows 11 Home',
    priceInr: 89990,
    wholesaleMinQty: 5,
    availability: 'Demo Status — Enquire for Live Stock',
    featured: false,
    image: '/images/laptop-pro-silver.jpg',
    gallery: ['/images/laptop-pro-silver.jpg', '/images/laptop-creator-oled.jpg'],
    highlights: [
      'Featherweight 1.2 kg chassis with vivid 120Hz OLED display',
      'Strong multi-core efficiency for creators and professionals',
      'Demo data placeholder — verify current stock with SSM INFOTECH',
    ],
    description:
      'Illustrative demo listing representing ultra-portable AMD Ryzen laptops combining portability and crisp OLED visuals.',
    isDemo: true,
  },
  {
    id: 'ssm-demo-08',
    slug: 'thinkpad-x1-carbon-g10-refurb-demo',
    name: 'ThinkPad X1 Carbon Pro (Demo Listing)',
    brand: 'Lenovo',
    category: 'Ultrabook',
    condition: 'Refurbished',
    processor: 'Intel Core i7 12th Gen',
    processorFamily: 'Intel Core i7',
    ram: '16GB LPDDR5',
    ramGb: 16,
    storage: '1TB Gen4 SSD',
    storageGb: 1024,
    display: '14" 2.2K IPS Matte',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Inspected Rapid-Charge Cell',
    weight: '1.12 kg',
    os: 'Windows 11 Pro',
    priceInr: 46500,
    wholesaleMinQty: 5,
    availability: 'Demo Status — Limited Grade-A Lot',
    featured: false,
    image: '/images/laptop-workstation-dark.jpg',
    gallery: ['/images/laptop-workstation-dark.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'Carbon-fiber weave top cover engineered for ultra-light durability',
      'Quality-tested keyboard, hinge, display uniformity, and I/O ports',
      'Demo catalog reference — reach out for exact unit pricing',
    ],
    description:
      'Illustrative demo listing showcasing flagship refurbished ultrabooks at accessible pricing for founders and consultants.',
    isDemo: true,
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
