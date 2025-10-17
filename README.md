# Houseplant Haven

A simple, modern storefront for browsing houseplants, adding them to a cart, and viewing a shopping cart powered by Redux state management. Built with plain HTML/CSS/JS to keep the focus on core web fundamentals.

## Demo / Repository
- Repository: `https://github.com/Macmac111203/HousePlant-Haven.git`

## Features (mapped to rubric)
- GitHub
  - Public repository URL
  - Redux-based cart management (`app.js`)
- Landing page (`index.html`)
  - Background hero image, company name, short paragraph
  - "Get Started" button linking to `products.html`
- Product listing (`products.html`)
  - Six unique plants with thumbnail, name, and price
  - Grouped into three categories (Easy Care, Flowering, Succulents)
  - Add to Cart button per plant:
    - Increments cart icon count
    - Disables after click
    - Adds the correct plant to cart
- Header (shared)
  - Present on products and cart pages
  - Shopping cart icon shows total items in cart
  - Navigation links between products and cart
- Shopping cart (`cart.html`)
  - Shows total items and total cost
  - Each item shows thumbnail, name, and unit price
  - Increase/Decrease quantity per item, with values updating
  - Delete button per item
  - Checkout button ("Coming Soon" alert)
  - Continue Shopping button back to `products.html`

## Tech Stack
- HTML5, CSS3
- Vanilla JavaScript
- Redux (via CDN)

## Getting Started
1. Clone the repository
```
bash
git clone https://github.com/Macmac111203/HousePlant-Haven.git
cd HousePlant-Haven
```
2. Open `index.html` in your browser to view the landing page.
3. Click "Get Started" to go to the product listing and add plants to the cart.
4. Open `cart.html` to view and manage your shopping cart.

No build step is required; all files are static.

## Project Structure
```
.
├── app.js            # Redux store, actions, UI update logic
├── cart.html         # Shopping cart page
├── index.html        # Landing page
├── products.html     # Product listing & Add-to-Cart buttons
├── style.css         # Styling (modern UI, responsive tweaks)
├── *.webp            # Local plant thumbnails (used in products & cart)
└── README.md         # This file
```

## Redux Overview
- State shape
```
js
{
  cart: [
    { name, price, thumbnail, quantity }
  ]
}
```
- Actions
  - `ADD_TO_CART` with payload `{ name, price, thumbnail }` (initial `quantity` = 1)
  - `INCREASE_QUANTITY` with payload `name`
  - `DECREASE_QUANTITY` with payload `name` (removes when quantity would fall below 1)
  - `REMOVE_ITEM` with payload `name` (confirm dialog)
- Persistence
  - State saved to and loaded from `localStorage` under key `reduxState`
- UI updates
  - `updateCartUI(state)` updates counts, totals, and the cart item list on page load and on every state change

## Notes
- Images are local `.webp` files to ensure they display without external dependencies.
- If you need to reset the cart, clear browser `localStorage` for this site or remove the `reduxState` key.

## License
MIT
