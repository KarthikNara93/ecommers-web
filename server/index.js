const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { init } = require('./db');

async function main() {
  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  const db = await init();

  // products
  app.get('/api/products', async (req, res) => {
    const products = await db.all('SELECT id, name, price, image FROM products');
    res.json(products);
  });

  // cart: add
  app.post('/api/cart', async (req, res) => {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

    // If same product exists in cart, increment qty
    const existing = await db.get('SELECT id, qty FROM cart WHERE productId = ?', productId);
    if (existing) {
      const newQty = existing.qty + Number(qty);
      await db.run('UPDATE cart SET qty = ? WHERE id = ?', newQty, existing.id);
      const item = await db.get('SELECT * FROM cart WHERE id = ?', existing.id);
      return res.json(item);
    }

    const result = await db.run('INSERT INTO cart (productId, qty) VALUES (?, ?)', productId, qty);
    const id = result.lastID;
    const item = await db.get('SELECT * FROM cart WHERE id = ?', id);
    res.json(item);
  });

  // remove cart item
  app.delete('/api/cart/:id', async (req, res) => {
    const id = req.params.id;
    await db.run('DELETE FROM cart WHERE id = ?', id);
    res.json({ success: true });
  });

  // get cart with details + total
  app.get('/api/cart', async (req, res) => {
    const rows = await db.all(`
      SELECT c.id as id, c.productId, c.qty, p.name, p.price, p.image
      FROM cart c
      JOIN products p ON p.id = c.productId
    `);
    let total = 0;
    const items = rows.map(r => {
      const lineTotal = r.price * r.qty;
      total += lineTotal;
      return { id: r.id, productId: r.productId, name: r.name, price: r.price, qty: r.qty, lineTotal };
    });
    res.json({ items, total: Number(total.toFixed(2)) });
  });

  // checkout (mock)
  app.post('/api/checkout', async (req, res) => {
    const { name, email, cartItems } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'name and email required' });

    // compute total. If cartItems provided, use them; otherwise use server cart
    let total = 0;
    let items = [];
    if (Array.isArray(cartItems) && cartItems.length) {
      // cartItems: [{productId, qty}]
      for (const it of cartItems) {
        const p = await db.get('SELECT id, name, price FROM products WHERE id = ?', it.productId);
        if (!p) continue;
        const line = { productId: p.id, name: p.name, price: p.price, qty: it.qty, lineTotal: Number((p.price * it.qty).toFixed(2)) };
        total += line.lineTotal;
        items.push(line);
      }
    } else {
      const serverCart = await db.all(`SELECT c.qty, p.id as productId, p.name, p.price FROM cart c JOIN products p ON p.id = c.productId`);
      for (const r of serverCart) {
        const lineTotal = Number((r.price * r.qty).toFixed(2));
        total += lineTotal;
        items.push({ productId: r.productId, name: r.name, price: r.price, qty: r.qty, lineTotal });
      }
    }

    total = Number(total.toFixed(2));
    const receipt = { id: Date.now(), name, email, items, total, timestamp: new Date().toISOString() };

    // clear server cart
    await db.run('DELETE FROM cart');

    res.json({ receipt });
  });

  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
