<div align="center">

# 🛍️ NovaCommerce — Modern Full-Stack E-Commerce Platform

**High-craft studio hardware storefront & Express 5 JSON REST API built with React 19, TypeScript, Tailwind CSS v4, and Vitest.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Storefront-38BDF8?style=for-the-badge&logo=githubpages&logoColor=white)](https://mohammed790.github.io/nova-commerce/)
![React 19](https://img.shields.io/badge/React-19-0B1120?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-0B1120?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-0B1120?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Express 5](https://img.shields.io/badge/Express-5-0B1120?style=for-the-badge&logo=express&logoColor=FFFFFF)
![Vitest](https://img.shields.io/badge/Vitest-Tested-0B1120?style=for-the-badge&logo=vitest&logoColor=6E9F18)

</div>

---

## ✨ Highlights & Features

- **🔎 Real-Time Storefront Discovery:** Instant keyword search, category pills, interactive max-price slider, and multi-mode sorting (Featured, Price Low→High, Price High→Low, Top Rated).
- **🎨 Studio Product Quick-View:** Interactive finish/color variant picker, technical specs grid, live stock indicators, and persistent wishlist toggling.
- **🛒 Slide-Over Persistent Cart Drawer:** `localStorage`-synced cart with live free-shipping progress bar (`$300` threshold), quantity controls, and promo code engine (`NOVA20` for 20% off, `WELCOME10` for 10% off).
- **💳 Express Checkout & Order History:** Full interactive checkout modal generating order confirmations (`NV-XXXXXX`) persisted in an accessible Order History drawer.
- **⚙️ Express 5 JSON REST API (`server/index.js`):** Ready-to-run Node.js backend exposing `/api/health`, `/api/products`, `/api/products/:id`, and `/api/orders`.
- **🧪 Automated Testing & CI/CD:** Unit-tested pricing, promo validation, filtering, and sorting logic via **Vitest**, with GitHub Actions CI + automated **GitHub Pages** deployment.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend UI** | React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Custom Vector Product Artwork |
| **Backend API** | Node.js, Express 5, RESTful JSON API |
| **Testing & CI/CD** | Vitest, Strict TypeScript (`tsc --noEmit`), GitHub Actions + GitHub Pages |

---

## 📁 Architecture

```text
nova-commerce/
├── .github/workflows/deploy.yml   # Automated tests, build & GitHub Pages deployment
├── server/
│   └── index.js                   # Express 5 JSON REST API (/api/products, /api/orders)
├── src/
│   ├── components/                # Navbar, ProductArtwork, ProductModal, CartDrawer, CheckoutModal
│   ├── data/products.ts           # Curated product catalog & variants
│   ├── utils/
│   │   ├── commerce.ts            # Pure pricing, promo, filter & sort logic
│   │   └── commerce.test.ts       # Vitest unit test suite
│   ├── types.ts                   # Shared domain TypeScript interfaces
│   └── App.tsx                    # Main storefront experience
├── package.json
└── vite.config.ts
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the frontend dev server
npm run dev

# 3. Run the Express 5 REST API (optional, port 4000)
npm run server

# 4. Run unit tests
npm test

# 5. Type-check & build for production
npm run build
```

---

## 🔌 REST API Endpoints (`server/index.js`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health & timestamp check |
| `GET` | `/api/products?category=&q=` | List or filter catalog products |
| `GET` | `/api/products/:id` | Retrieve single product details |
| `GET` | `/api/orders` | List submitted orders |
| `POST` | `/api/orders` | Create & validate a new customer order |
