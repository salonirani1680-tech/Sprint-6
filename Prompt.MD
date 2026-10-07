# Prompts.md — AI Engineering Session Audit Log

This document serves as the official prompt engineering audit log for the **ShopZone Single Page Application (SPA)** development sprint, in compliance with corporate AI usage policies. It records pair-programming prompts, architectural debugging, and technical decision-making sessions.

---

## Session 1: Client-Side Hash Routing Architecture

**Objective:** Understand how to build a Single Page Application (SPA) router using vanilla JavaScript without standard page reloads.

### Prompt:
> How can I create a client-side router using plain HTML, CSS, and JavaScript that handles route changes like `/shop` and `/product/:id` without reloading the browser page?

### Technical Takeaway / Architectural Decision:
- **Concept:** Standard `<a>` links trigger browser-level HTTP page requests, destroying client-side state in vanilla JavaScript. Using `window.location.hash` (`#/shop`, `#/product/1`) allows event listening via `hashchange` while maintaining persistent application execution on the same page.
- **Implementation:** Built a custom asynchronous `router()` function registered to `window.addEventListener('hashchange', router)`. Extracted dynamic route parameters using `hash.split('/')` for parameterized dynamic paths like `#/product/:id`.

---

## Session 2: Global State Management & Persistence

**Objective:** Replicate React's Context API behavior using a centralized plain JavaScript state object synchronized with `localStorage`.

### Prompt:
> How can I manage global cart state across multiple view renderings in vanilla JS and ensure data survives a hard browser refresh?

### Technical Takeaway / Architectural Decision:
- **State Architecture:** Created a single centralized global `state` object holding `cart`, `isLoggedIn`, and `products`.
- **Persistence Pattern:** Wrapped state mutations inside state helper functions (`saveCart()`, `saveAuth()`) that write directly to `localStorage.setItem()` and simultaneously trigger navbar badge re-renders across the application tree.

---

## Session 3: Protected Routes & Auth Interception

**Objective:** Implement route protection that intercepts unauthenticated users attempting to open `#/checkout`.

### Prompt:
> How do I restrict access to a specific route like `#/checkout` in a vanilla JS router if `isLoggedIn` is false?

### Technical Takeaway / Architectural Decision:
- **Route Guard:** Added conditional interceptor logic directly inside the main route matching engine:
  ```javascript
  if (hash === '#/checkout') {
    if (!state.isLoggedIn) {
      window.location.hash = '#/login';
      return;
    }
    root.innerHTML = CheckoutView();
  }