import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'ssm_infotech.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    condition TEXT NOT NULL CHECK (condition IN ('New', 'Refurbished')),
    processor TEXT NOT NULL,
    processor_family TEXT NOT NULL,
    ram TEXT NOT NULL,
    ram_gb INTEGER NOT NULL,
    storage TEXT NOT NULL,
    storage_gb INTEGER NOT NULL,
    display TEXT NOT NULL,
    graphics TEXT NOT NULL,
    battery TEXT NOT NULL,
    weight TEXT NOT NULL,
    os TEXT NOT NULL,
    price_inr INTEGER NOT NULL,
    wholesale_min_qty INTEGER NOT NULL DEFAULT 5,
    availability TEXT NOT NULL,
    featured INTEGER NOT NULL DEFAULT 0,
    image TEXT NOT NULL,
    gallery_json TEXT NOT NULL,
    highlights_json TEXT NOT NULL,
    description TEXT NOT NULL,
    is_demo INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL CHECK (type IN ('contact', 'product_quote', 'wholesale')),
    name TEXT NOT NULL,
    business_name TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT,
    quantity INTEGER,
    product_id TEXT,
    product_name TEXT,
    requirements TEXT,
    message TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export const DEMO_PRODUCTS_SEED = [
  {
    id: 'ssm-demo-01',
    slug: 'dell-xps-14-pro-demo',
    name: 'XPS 14 Ultra Creator (Demo Listing)',
    brand: 'Dell',
    category: 'Ultrabook',
    condition: 'New',
    processor: 'Intel Core Ultra 7 155H',
    processor_family: 'Intel Core Ultra',
    ram: '16GB LPDDR5x',
    ram_gb: 16,
    storage: '512GB NVMe SSD',
    storage_gb: 512,
    display: '14.5" 3.2K OLED Anti-Reflective',
    graphics: 'Intel Arc Graphics',
    battery: 'Up to 14 hrs (69.5Wh)',
    weight: '1.68 kg',
    os: 'Windows 11 Pro',
    price_inr: 124999,
    wholesale_min_qty: 5,
    availability: 'Demo Status — Enquire for Live Stock',
    featured: 1,
    image: '/images/laptop-pro-silver.jpg',
    gallery: ['/images/laptop-pro-silver.jpg', '/images/laptop-creator-oled.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'CNC-machined aluminum chassis with InfinityEdge display',
      'Factory-sealed configuration (illustrative demo specs)',
      'Bulk corporate deployment options available',
    ],
    description:
      'Illustrative demo listing representing flagship new ultrabooks for executives, developers, and creative studios. Contact SSM INFOTECH for verified live pricing and Moradabad availability.',
  },
  {
    id: 'ssm-demo-02',
    slug: 'thinkpad-t14-gen3-refurb-demo',
    name: 'ThinkPad T14 Business Edition (Demo Listing)',
    brand: 'Lenovo',
    category: 'Business',
    condition: 'Refurbished',
    processor: 'Intel Core i7 12th Gen',
    processor_family: 'Intel Core i7',
    ram: '16GB DDR4',
    ram_gb: 16,
    storage: '512GB Gen4 SSD',
    storage_gb: 512,
    display: '14" FHD IPS Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Multi-point Tested Health Check',
    weight: '1.36 kg',
    os: 'Windows 11 Pro',
    price_inr: 34500,
    wholesale_min_qty: 10,
    availability: 'Demo Status — Wholesale & Single Unit',
    featured: 1,
    image: '/images/laptop-business-slate.jpg',
    gallery: ['/images/laptop-business-slate.jpg', '/images/laptop-refurb-classic.jpg', '/images/laptop-wholesale-fleet.jpg'],
    highlights: [
      'Quality-tested enterprise keyboard, ports, thermal & display check',
      'Ideal for IT teams, students, and office bulk procurement',
      'Illustrative demo price — request current wholesale slab',
    ],
    description:
      'Illustrative demo listing showcasing SSM INFOTECH quality-tested refurbished corporate laptops engineered for reliability and value.',
  },
  {
    id: 'ssm-demo-03',
    slug: 'hp-elitebook-840-g9-refurb-demo',
    name: 'EliteBook 840 Enterprise (Demo Listing)',
    brand: 'HP',
    category: 'Business',
    condition: 'Refurbished',
    processor: 'Intel Core i5 12th Gen',
    processor_family: 'Intel Core i5',
    ram: '16GB DDR5',
    ram_gb: 16,
    storage: '512GB NVMe SSD',
    storage_gb: 512,
    display: '14" WUXGA IPS Micro-Edge',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Diagnostic Verified Cell Health',
    weight: '1.36 kg',
    os: 'Windows 11 Pro',
    price_inr: 31900,
    wholesale_min_qty: 10,
    availability: 'Demo Status — Enquire for Bulk Lots',
    featured: 1,
    image: '/images/laptop-refurb-classic.jpg',
    gallery: ['/images/laptop-refurb-classic.jpg', '/images/laptop-business-slate.jpg', '/images/laptop-pro-silver.jpg'],
    highlights: [
      'Sleek aluminum unibody tested for cosmetic and hardware grade',
      'Upgradeable memory and NVMe options on request',
      'Strong demand model for dealers and coaching centers',
    ],
    description:
      'Illustrative demo listing for refurbished HP EliteBook series — balancing sleek aesthetics, dependable performance, and accessible pricing.',
  },
  {
    id: 'ssm-demo-04',
    slug: 'macbook-pro-14-m3-new-demo',
    name: 'ProBook Studio M-Series 14 (Demo Listing)',
    brand: 'Apple',
    category: 'Creator',
    condition: 'New',
    processor: 'Apple M3 Pro 11-Core',
    processor_family: 'Apple Silicon',
    ram: '18GB Unified Memory',
    ram_gb: 18,
    storage: '512GB SSD',
    storage_gb: 512,
    display: '14.2" Liquid Retina XDR',
    graphics: '14-Core Integrated GPU',
    battery: 'Up to 18 hrs',
    weight: '1.55 kg',
    os: 'macOS',
    price_inr: 168900,
    wholesale_min_qty: 3,
    availability: 'Demo Status — Order on Request',
    featured: 1,
    image: '/images/laptop-creator-oled.jpg',
    gallery: ['/images/laptop-creator-oled.jpg', '/images/laptop-pro-silver.jpg', '/images/laptop-workstation-dark.jpg'],
    highlights: [
      'Studio-grade color accuracy and whisper-quiet thermals',
      'Ideal for video production, architecture, and iOS development',
      'Demo specification & placeholder price for catalogue preview',
    ],
    description:
      'Illustrative demo listing for flagship Apple Silicon workstations available through direct enquiry with SSM INFOTECH.',
  },
  {
    id: 'ssm-demo-05',
    slug: 'precision-5680-workstation-new-demo',
    name: 'Precision Workstation 5680 (Demo Listing)',
    brand: 'Dell',
    category: 'Workstation',
    condition: 'New',
    processor: 'Intel Core i9 13th Gen',
    processor_family: 'Intel Core i9',
    ram: '32GB DDR5',
    ram_gb: 32,
    storage: '1TB Gen4 NVMe SSD',
    storage_gb: 1024,
    display: '16" FHD+ Pro Color Panel',
    graphics: 'NVIDIA RTX Ada Series',
    battery: '99.5Wh ExpressCharge',
    weight: '1.91 kg',
    os: 'Windows 11 Pro',
    price_inr: 189000,
    wholesale_min_qty: 3,
    availability: 'Demo Status — Enterprise Quote',
    featured: 1,
    image: '/images/laptop-workstation-dark.jpg',
    gallery: ['/images/laptop-workstation-dark.jpg', '/images/laptop-creator-oled.jpg', '/images/laptop-wholesale-fleet.jpg'],
    highlights: [
      'Built for CAD, 3D rendering, AI workloads, and engineering teams',
      'Dual-fan vapor cooling and dual Thunderbolt ports',
      'Custom RAM/SSD enterprise sourcing on request',
    ],
    description:
      'Illustrative demo listing for heavy-duty mobile workstations. Request a tailored B2B quote for studio or engineering procurement.',
  },
  {
    id: 'ssm-demo-06',
    slug: 'latitude-5430-wholesale-lot-refurb-demo',
    name: 'Latitude 5430 Bulk Ready (Demo Listing)',
    brand: 'Dell',
    category: 'Wholesale Fleet',
    condition: 'Refurbished',
    processor: 'Intel Core i5 11th Gen',
    processor_family: 'Intel Core i5',
    ram: '8GB DDR4',
    ram_gb: 8,
    storage: '256GB NVMe SSD',
    storage_gb: 256,
    display: '14" FHD Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Tested Standard Cycle',
    weight: '1.37 kg',
    os: 'Windows 11 Pro',
    price_inr: 24900,
    wholesale_min_qty: 10,
    availability: 'Demo Status — Bulk Lot Available on Enquiry',
    featured: 1,
    image: '/images/laptop-wholesale-fleet.jpg',
    gallery: ['/images/laptop-wholesale-fleet.jpg', '/images/laptop-refurb-classic.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'Cost-effective refurbished standard for schools, startups, and resellers',
      'Pre-delivery QA checklist covering display, storage, battery, and ports',
      'Tiered wholesale pricing based on order quantity',
    ],
    description:
      'Illustrative demo listing tailored for resellers, institutions, and growing teams seeking dependable refurbished units in quantity.',
  },
  {
    id: 'ssm-demo-07',
    slug: 'asus-zenbook-14-oled-new-demo',
    name: 'ZenBook 14 OLED Air (Demo Listing)',
    brand: 'ASUS',
    category: 'Ultrabook',
    condition: 'New',
    processor: 'AMD Ryzen 7 8840HS',
    processor_family: 'AMD Ryzen 7',
    ram: '16GB LPDDR5x',
    ram_gb: 16,
    storage: '1TB NVMe SSD',
    storage_gb: 1024,
    display: '14" 2.8K 120Hz OLED',
    graphics: 'AMD Radeon 780M',
    battery: '75Wh All-Day Cell',
    weight: '1.20 kg',
    os: 'Windows 11 Home',
    price_inr: 89990,
    wholesale_min_qty: 5,
    availability: 'Demo Status — Enquire for Live Stock',
    featured: 0,
    image: '/images/laptop-pro-silver.jpg',
    gallery: ['/images/laptop-pro-silver.jpg', '/images/laptop-creator-oled.jpg'],
    highlights: [
      'Featherweight 1.2 kg chassis with vivid 120Hz OLED display',
      'Strong multi-core efficiency for creators and professionals',
      'Demo data placeholder — verify current stock with SSM INFOTECH',
    ],
    description:
      'Illustrative demo listing representing ultra-portable AMD Ryzen laptops combining portability and crisp OLED visuals.',
  },
  {
    id: 'ssm-demo-08',
    slug: 'thinkpad-x1-carbon-g10-refurb-demo',
    name: 'ThinkPad X1 Carbon Pro (Demo Listing)',
    brand: 'Lenovo',
    category: 'Ultrabook',
    condition: 'Refurbished',
    processor: 'Intel Core i7 12th Gen',
    processor_family: 'Intel Core i7',
    ram: '16GB LPDDR5',
    ram_gb: 16,
    storage: '1TB Gen4 SSD',
    storage_gb: 1024,
    display: '14" 2.2K IPS Matte',
    graphics: 'Intel Iris Xe Graphics',
    battery: 'Inspected Rapid-Charge Cell',
    weight: '1.12 kg',
    os: 'Windows 11 Pro',
    price_inr: 46500,
    wholesale_min_qty: 5,
    availability: 'Demo Status — Limited Grade-A Lot',
    featured: 0,
    image: '/images/laptop-workstation-dark.jpg',
    gallery: ['/images/laptop-workstation-dark.jpg', '/images/laptop-business-slate.jpg'],
    highlights: [
      'Carbon-fiber weave top cover engineered for ultra-light durability',
      'Quality-tested keyboard, hinge, display uniformity, and I/O ports',
      'Demo catalog reference — reach out for exact unit pricing',
    ],
    description:
      'Illustrative demo listing showcasing flagship refurbished ultrabooks at accessible pricing for founders and consultants.',
  },
];

const countRow = db.prepare('SELECT COUNT(*) AS count FROM products').get();
if (!countRow || countRow.count === 0) {
  const insert = db.prepare(`
    INSERT INTO products (
      id, slug, name, brand, category, condition, processor, processor_family,
      ram, ram_gb, storage, storage_gb, display, graphics, battery, weight, os,
      price_inr, wholesale_min_qty, availability, featured, image, gallery_json,
      highlights_json, description, is_demo
    ) VALUES (
      @id, @slug, @name, @brand, @category, @condition, @processor, @processor_family,
      @ram, @ram_gb, @storage, @storage_gb, @display, @graphics, @battery, @weight, @os,
      @price_inr, @wholesale_min_qty, @availability, @featured, @image, @gallery_json,
      @highlights_json, @description, 1
    )
  `);

  for (const item of DEMO_PRODUCTS_SEED) {
    const { gallery, highlights, ...rowFields } = item;
    insert.run({
      ...rowFields,
      gallery_json: JSON.stringify(gallery),
      highlights_json: JSON.stringify(highlights),
    });
  }
}

export default db;
