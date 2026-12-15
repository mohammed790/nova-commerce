import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Basic CORS for local frontend dev server
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const catalog = [
  { id: 'nc-01', name: 'Aether Pro ANC Headphones', category: 'Audio', price: 349, stock: 18, rating: 4.9 },
  { id: 'nc-02', name: 'KeyChrono 75% Aluminum Mechanical', category: 'Keyboards', price: 219, stock: 24, rating: 4.8 },
  { id: 'nc-03', name: 'Lumen 5K Studio Display 27"', category: 'Displays', price: 1199, stock: 7, rating: 4.9 },
  { id: 'nc-04', name: 'Pulse Wireless Precision Mouse', category: 'Peripherals', price: 129, stock: 42, rating: 4.7 },
  { id: 'nc-05', name: 'VoxStudio Condenser USB-C Mic', category: 'Audio', price: 179, stock: 15, rating: 4.8 },
  { id: 'nc-06', name: 'ThunderDock 14-in-1 Hub', category: 'Accessories', price: 249, stock: 19, rating: 4.6 },
  { id: 'nc-07', name: 'Arc Minimalist Desk Lamp', category: 'Workspace', price: 159, stock: 31, rating: 4.8 },
  { id: 'nc-08', name: 'NVMe Vault 2TB Portable SSD', category: 'Storage', price: 199, stock: 26, rating: 4.9 },
];

const orders = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'nova-commerce-api', timestamp: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  const { category, q } = req.query;
  let items = [...catalog];

  if (typeof category === 'string' && category !== 'All') {
    items = items.filter((item) => item.category.toLowerCase() === category.toLowerCase());
  }
  if (typeof q === 'string' && q.trim()) {
    const term = q.trim().toLowerCase();
    items = items.filter((item) => item.name.toLowerCase().includes(term));
  }

  res.json({ count: items.length, data: items });
});

app.get('/api/products/:id', (req, res) => {
  const product = catalog.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json({ data: product });
});

app.get('/api/orders', (_req, res) => {
  res.json({ count: orders.length, data: orders });
});

app.post('/api/orders', (req, res) => {
  const { customer, items, total } = req.body ?? {};
  if (!customer?.name || !customer?.email || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Invalid order payload: customer and items are required.' });
  }

  const order = {
    id: `NV-${Math.floor(100000 + Math.random() * 900000)}`,
    customer,
    items,
    total: Number(total) || 0,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  orders.unshift(order);
  res.status(201).json({ data: order });
});

app.listen(PORT, () => {
  console.log(`NovaCommerce API listening on http://localhost:${PORT}`);
});
