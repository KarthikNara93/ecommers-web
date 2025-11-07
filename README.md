# Mock E-Com Cart — Vibe Commerce Screening

This repo contains a small full-stack shopping cart demo (React frontend + Node/Express backend + SQLite DB).

Quick start (PowerShell):

1. Server

   cd server
   npm install
   npm start

2. Client (in a new terminal)

   cd client
   npm install
   npm run dev

The server runs on http://localhost:4000 and the client on http://localhost:5173 by default.

API endpoints:

- GET /api/products
- GET /api/cart
- POST /api/cart  { productId, qty }
- DELETE /api/cart/:id
- POST /api/checkout { name, email, cartItems }

See server/README.md and client/README.md for more details.
