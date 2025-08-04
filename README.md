# 🛒 Shopping Cart – React & Next.js Challenge

## Overview

This is a sample shopping cart application built with **React**, **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.  
It demonstrates clean architecture, componentization, responsive UI, and basic state management with the Context API.

The app uses [Fake Store API](https://fakestoreapi.com/products) for product data.

---

## Features

- 📦 **Product Listing:** Clean, card-style grid, 3 per row, paginated via "View More".
- 🔍 **Client-side Search:** Search bar filters already-loaded products in real-time.
- 🛒 **Cart Management:** Add, remove, and update quantities. Live badge in header.
- 💵 **Product Details:** Beautiful product info page with add-to-cart.
- ♻️ **Cart Persistence:** Cart contents are stored in localStorage.
- 💻 **Responsive Design:** Works on all devices, visually consistent.
- 🧩 **Context API:** Global cart state, no external state library needed.
- 🛠️ **TypeScript:** All logic is type-safe and maintainable.
- 🧪 ~~**Unit Tests:** Core cart logic tested with Jest (see `/src/context/CartReducer.ts`)~~.

---

## How to Run

### 1. **Clone the Repo**
```bash
git clone https://github.com/FabioRNT/react-shopping-cart.git
cd shopping-cart
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Configure Allowed Image Domains**
(Fake Store API images are already allowed in `next.config.js`.)

### 4. **Start in Development**
```bash
npm run dev
```
App runs on [http://localhost:3000](http://localhost:3000)

### 5. **Production Build**
```bash
npm run build
npm start
```

---

## Docker Support

You can run the app in Docker:

```bash
docker-compose up --build
```
App will be available at [http://localhost:3000](http://localhost:3000)

---

## Folder Structure

```
src/
  app/                # Next.js App Router structure
    layout.tsx        # Global layout, wraps in CartProvider
    page.tsx          # Home page
    cart/page.tsx     # Cart page
    products/[id]/page.tsx # Product details page
  components/         # Header, ProductList, ProductCard, etc.
  context/            # CartContext, CartReducer
  hooks/              # useCart custom hook
  utils/              # LocalStorage helpers
```

---

## Design Decisions

- **State Management:** React Context for global cart. No Redux or third-party needed for this scope.
- **Styling:** Tailwind CSS for rapid, utility-first responsive styles.
- **Persistence:** Cart state is saved/restored from localStorage for user experience.
- **Componentization:** ProductCard, ProductList, Header, CartPage, ProductDetails are modular and reusable.
- ~~**Testing:** Cart reducer logic tested with Jest (see `/src/context/__tests__/cartReducer.test.ts`).~~

---

## How It Works

- **Add to Cart:**  
  On any product card or details page, "+" adds one item to cart. Cart badge updates instantly.

- **Product Search:**  
  The search bar in the header filters only the products currently loaded, client-side, with zero extra API requests.

- **Pagination:**  
  Home page loads three products per row; "View More" loads more—no API refetch, all products loaded on first fetch.

- **Cart Page:**  
  View, update quantities, remove items, clear cart, and continue shopping with one click.

---

## Customization

- **Branding:**  
  Swap out the logo in `Header.tsx` for your own.

- **Styling:**  
  Tweak Tailwind classes or add to `/src/app/globals.css`.

- **API:**  
  Change the API endpoint in `/src/components/ProductList.tsx` if you want to use another product source.

---

## Known Issues
- refinement and improvements on UX are planned for next version

---

## Author & Challenge Notes

This project was completed for a technical challenge.
- **Developed by:** [Fabio Ribeiro]
- **Contact:** [fabio.rnt.dev@gmail.com]

---

## License

MIT – Use freely for demo, learning, and portfolio purposes.
