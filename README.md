# Shopping Cart — Vue 3 + TypeScript + Pinia

A shopping cart page built to implement a fully functional cart using Vue 3, TypeScript, and Tailwind CSS, with data fetched from a public REST API.

## Tech Stack

- **Vue 3** — Composition API with `<script setup>`
- **TypeScript** — strict typing throughout
- **Pinia** — state management for cart data
- **Tailwind CSS v4** — utility-first styling
- **Vite** — project bundler and dev server
- **Vitest** — unit tests for store logic

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm run test

# Production build
npm run build
```

## Features

### Core

- **Product listing** — fetches 5 products from FakeStoreAPI on page load and populates the cart
- **Quantity controls** — increment and decrement buttons per item
- **Remove item** — remove a single item via the × button on the product image
- **Clear cart** — removes all items at once
- **Add item** — sends a POST request to FakeStoreAPI and adds the returned product to the cart
- **Cart totals** — subtotal, 20% tax, and grand total update reactively as quantities change
- **Proceed to Checkout** — triggers a confirmation notification

### UX Details

- **Quantity minimum** — the − button is disabled when quantity is 1, preventing accidental removal
- **Quantity maximum** — the + button is disabled at 5 items per product, with a tooltip explaining the limit
- **Clear Cart disabled** — the button is disabled when the cart is empty, no redundant action possible
- **Proceed to Checkout disabled** — also disabled when cart is empty
- **Column headers hidden** — the product table header hides automatically when there are no items
- **Loading and error states** — shown during the initial API fetch
- **Empty cart state** — friendly message shown when all items have been removed

### Shipping Calculator (Optional)

- Form with city, address, and postcode fields
- Validation on all three fields before calculating
- Postcode validates for numbers only
- Generates a random shipping cost between $5–$30 on submit
- Shipping cost is included in the cart grand total once calculated

### Tests

11 unit tests covering store logic:

- `setItems` populates the cart correctly
- `addItem` adds a product with quantity 1
- `removeItem` removes the correct product
- `clearCart` empties all items
- `incrementQty` increases quantity
- `incrementQty` does not exceed 5
- `decrementQty` decreases quantity
- `decrementQty` does not go below 1
- `subtotal` calculates correctly
- `tax` is 20% of subtotal
- `total` is subtotal plus tax

## Project Structure

```
src/
├── types/
│   └── index.ts          # Product and CartItem interfaces
├── services/
│   └── cartApi.ts        # API calls — fetchProducts, postProduct
├── stores/
│   └── cart.ts           # Pinia store — state, getters, actions
├── components/
│   └── CartItemRow.vue   # Single cart item row
├── views/
│   └── CartView.vue      # Main page — layout, orchestration, shipping form
└── App.vue
```

## Architecture Notes

- API service layer (`cartApi.ts`) is kept separate from the store — it only makes HTTP calls and returns data, with no knowledge of Pinia
- Async data fetching happens in the view (`onMounted`), not in the store — the store handles only state and synchronous mutations
- `CartItemRow` calls store actions directly, avoiding prop drilling and event chains
- A `Date.now()` generated id is assigned to items added via POST, since FakeStoreAPI always returns the same fake id — this prevents duplicate key conflicts

## API

Data is fetched from [FakeStoreAPI](https://fakestoreapi.com) — a free public REST API for frontend prototyping. POST requests are simulated; data does not persist on the server.

**Live demo:** https://shopping-cart-rose-delta.vercel.app/