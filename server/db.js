const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function init() {
  const db = await open({
    filename: path.join(__dirname, 'data.db'),
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT,
      price REAL,
      image TEXT
    );

    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY,
      productId INTEGER,
      qty INTEGER,
      createdAt TEXT DEFAULT (datetime('now'))
    );
  `);

  // seed products if empty
  const row = await db.get('SELECT count(*) as c FROM products');
  if (row.c === 0) {
    const items = [
      ['Vibe T-Shirt', 999, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop'],
      ['Vibe Hoodie', 2499, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop'],
      ['Vibe Cap', 599, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=300&fit=crop'],
      ['Vibe Sneakers', 3999, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop'],
      ['Vibe Socks (3-pack)', 449, 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=300&h=300&fit=crop'],
      ['Vibe Mug', 599, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=300&fit=crop'],
      ['Vibe Tote Bag', 699, 'https://images.unsplash.com/photo-1597484662317-9bd7bdda2907?w=300&h=300&fit=crop'],
      ['Vibe Sticker Pack', 299, 'https://images.unsplash.com/photo-1612404819070-77c6da472e68?w=300&h=300&fit=crop']
    ];
    const stmt = await db.prepare('INSERT INTO products (name, price, image) VALUES (?, ?, ?)');
    try {
      await db.run('BEGIN TRANSACTION');
      for (const p of items) {
        await stmt.run(p[0], p[1]);
      }
      await db.run('COMMIT');
    } catch (e) {
      await db.run('ROLLBACK');
      throw e;
    } finally {
      await stmt.finalize();
    }
  }

  return db;
}

module.exports = { init };
