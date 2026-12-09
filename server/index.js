import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function mapProductRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.category,
    condition: row.condition,
    processor: row.processor,
    processorFamily: row.processor_family,
    ram: row.ram,
    ramGb: row.ram_gb,
    storage: row.storage,
    storageGb: row.storage_gb,
    display: row.display,
    graphics: row.graphics,
    battery: row.battery,
    weight: row.weight,
    os: row.os,
    priceInr: row.price_inr,
    wholesaleMinQty: row.wholesale_min_qty,
    availability: row.availability,
    featured: Boolean(row.featured),
    image: row.image,
    gallery: JSON.parse(row.gallery_json || '[]'),
    highlights: JSON.parse(row.highlights_json || '[]'),
    description: row.description,
    isDemo: Boolean(row.is_demo),
  };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'ssm-infotech-api',
    database: 'sqlite-local',
    note: 'Local SQLite database active for demo catalog and inquiry persistence.',
  });
});

app.get('/api/products', (req, res) => {
  try {
    const {
      search = '',
      condition = '',
      brand = '',
      processor = '',
      ram = '',
      storage = '',
      maxPrice = '',
      sort = 'featured',
    } = req.query;

    const conditions = [];
    const params = {};

    if (search) {
      conditions.push(
        '(LOWER(name) LIKE @search OR LOWER(brand) LIKE @search OR LOWER(processor) LIKE @search OR LOWER(category) LIKE @search)'
      );
      params.search = `%${String(search).toLowerCase()}%`;
    }
    if (condition && condition !== 'All') {
      conditions.push('condition = @condition');
      params.condition = String(condition);
    }
    if (brand && brand !== 'All') {
      conditions.push('brand = @brand');
      params.brand = String(brand);
    }
    if (processor && processor !== 'All') {
      conditions.push('processor_family = @processor');
      params.processor = String(processor);
    }
    if (ram && ram !== 'All') {
      conditions.push('ram_gb >= @ramGb');
      params.ramGb = Number(ram);
    }
    if (storage && storage !== 'All') {
      conditions.push('storage_gb >= @storageGb');
      params.storageGb = Number(storage);
    }
    if (maxPrice && Number(maxPrice) > 0) {
      conditions.push('price_inr <= @maxPrice');
      params.maxPrice = Number(maxPrice);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    let orderClause = 'ORDER BY featured DESC, price_inr ASC';
    if (sort === 'price-asc') orderClause = 'ORDER BY price_inr ASC';
    else if (sort === 'price-desc') orderClause = 'ORDER BY price_inr DESC';
    else if (sort === 'name-asc') orderClause = 'ORDER BY name ASC';

    const rows = db.prepare(`SELECT * FROM products ${whereClause} ${orderClause}`).all(params);
    res.json({
      isDemoCatalog: true,
      count: rows.length,
      products: rows.map(mapProductRow),
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Unable to fetch products.' });
  }
});

app.get('/api/products/:slug', (req, res) => {
  try {
    const row = db
      .prepare('SELECT * FROM products WHERE slug = ? OR id = ?')
      .get(req.params.slug, req.params.slug);
    if (!row) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json({ product: mapProductRow(row) });
  } catch (error) {
    console.error('Error fetching product detail:', error);
    res.status(500).json({ error: 'Unable to load product.' });
  }
});

const contactInquirySchema = z.object({
  type: z.enum(['contact', 'product_quote']).default('contact'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  subject: z.string().trim().optional(),
  productId: z.string().trim().optional(),
  productName: z.string().trim().optional(),
  quantity: z.coerce.number().int().min(1).max(10000).optional(),
  message: z.string().trim().min(5, 'Please include a short message.'),
});

const wholesaleInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  businessName: z.string().trim().min(2, 'Please enter your business or organization name.'),
  email: z.string().trim().email('Please enter a valid business email.'),
  phone: z.string().trim().min(7, 'Please enter a valid contact number.'),
  quantity: z.coerce.number().int().min(2, 'Minimum bulk quantity is 2 units.').max(50000),
  requirements: z.string().trim().min(8, 'Please describe your laptop requirements.'),
});

app.post('/api/inquiries', (req, res) => {
  const parsed = contactInquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid inquiry submission.',
    });
  }

  const data = parsed.data;
  try {
    const result = db
      .prepare(
        `INSERT INTO inquiries (
          type, name, email, phone, subject, quantity, product_id, product_name, message
        ) VALUES (
          @type, @name, @email, @phone, @subject, @quantity, @productId, @productName, @message
        )`
      )
      .run({
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject || (data.productName ? `Quote: ${data.productName}` : 'General Enquiry'),
        quantity: data.quantity || 1,
        productId: data.productId || null,
        productName: data.productName || null,
        message: data.message,
      });

    res.status(201).json({
      ok: true,
      id: Number(result.lastInsertRowid),
      message: 'Enquiry saved in local database. Replace with live CRM/email integration for production.',
    });
  } catch (error) {
    console.error('Error saving contact inquiry:', error);
    res.status(500).json({ error: 'Failed to save enquiry.' });
  }
});

app.post('/api/wholesale', (req, res) => {
  const parsed = wholesaleInquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid wholesale enquiry.',
    });
  }

  const data = parsed.data;
  try {
    const result = db
      .prepare(
        `INSERT INTO inquiries (
          type, name, business_name, email, phone, subject, quantity, requirements
        ) VALUES (
          'wholesale', @name, @businessName, @email, @phone, 'Wholesale / Bulk Order Enquiry', @quantity, @requirements
        )`
      )
      .run(data);

    res.status(201).json({
      ok: true,
      id: Number(result.lastInsertRowid),
      message: 'Wholesale enquiry saved in local database. Connect email/WhatsApp webhook for live sales alerts.',
    });
  } catch (error) {
    console.error('Error saving wholesale inquiry:', error);
    res.status(500).json({ error: 'Failed to submit wholesale enquiry.' });
  }
});

app.listen(PORT, () => {
  console.log(`SSM INFOTECH Express API listening on http://localhost:${PORT}`);
});
