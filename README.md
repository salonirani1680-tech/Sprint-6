# ShopZone — Single Page E-Commerce Application

ShopZone is an enterprise-grade Single Page Application (SPA) built using pure **Vanilla HTML, CSS, and JavaScript**. It communicates with a REST API to render dynamic product listings, maintain persistent global cart state, simulate guest authentication, and manage client-side routing without browser page reloads.

---

## 🚀 Live Demo & Project Links

- **Live Deployment:** [Insert Your Vercel URL Here]
- **QA Demo Video (3 Min):** [Insert Your Video URL Here]
- **GitHub Repository:** [Insert Your Repository URL Here]

---

## ✨ Features & Engineering Scope

### Phase 1: Base Routing Architecture (P0)
- **Hash-Based Client-Side Routing:** Custom router handles dynamic URL updates (`#/`, `#/shop`, `#/product/:id`, `#/contact`) seamlessly without triggering browser reloads.
- **REST API Integration:** Consumes `https://dummyjson.com/products` for store inventory.
- **Dynamic Data Hydration:** Dynamically extracts the product ID from the route hash to fetch and render detailed product views.

### Phase 2: Global State Management (P1)
- **Global Cart Context:** Manages cart operations centrally without framework dependencies or third-party libraries.
- **State Mutation & Quantity Handling:** Prevents duplicate item entries by updating item quantities dynamically.
- **UI Synchronization:** Persistent global navbar featuring a dynamic badge counter updated across all view changes.
- **Cart Aggregation:** Interactive `#/cart` view displaying selected items, sub-totals, and total cost calculation.

### Phase 3: Auth Mocking & Route Protection (P2)
- **State Persistence:** Synchronizes global cart and user login status with `localStorage` to survive hard browser refreshes.
- **Mock Authentication:** Includes a `#/login` route allowing users to "Login as Guest".
- **Protected Routes:** Intercepts unauthorized navigation to `#/checkout` and automatically redirects users to `#/login`.

---

## 🛠️ Project Structure

```text
shopzone/
├── index.html        # Main SPA Entry Point & Mount Target
├── css/
│   └── styles.css    # Global Application Styles & Layout Specs
├── js/
│   ├── state.js      # Global State Management & LocalStorage Sync
│   ├── views.js      # Component & View Render Templates
│   ├── router.js     # Client-Side Hash Router Logic & Route Protection
│   └── app.js        # Global Event Handlers & Initialization Logic
├── vercel.json       # Routing Rewrite Configurations for Vercel Deployment
├── README.md         # Documentation & Build Overview
└── Prompts.md        # AI Pair-Programming Audit Log