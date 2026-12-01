# GlassShield — Tempered Mobile Phone Glass Store

A lightweight, full-stack Next.js e-commerce application dedicated exclusively to **Tempered Mobile Phone Glass** across all major smartphone companies (Apple, Samsung, OnePlus, Google Pixel, Xiaomi, Nothing, and more).

---

## Key Features

### Customer Storefront
- **Landing / Home Page (`/`)**
  - Top header with **Company Logo** (click from any page to open the navigation sidebar drawer), pill **Search Bar** (search by phone model, company, or glass type), **Cart** badge, and **Login / Signup** button.
  - **Filters** panel to filter by **Mobile Company** and **Tempered Glass Type** (`Clear 9H HD`, `Matte Anti-Glare`, `Privacy 28° Anti-Spy`, `UV Curved 3D`, `Blue Light Eye Care`, or custom types).
  - Scrolling **`<marquee>` Discount Banner** controllable from the Admin Dashboard.
  - 4-column responsive product grid where each card's **Buy Now** button navigates directly to that phone's product page.
- **Product Page (`/product/[slug]`)**
  - Left thumbnail strip + main product image viewer.
  - **One Model, Many Glass Types**: interactive variant pills to switch between all tempered glass types available for that mobile phone (dynamically updates images, offer price, original price, and stock).
  - 3-box highlight row: **Offer Price**, **Free Delivery**, and **No Exchange** policy.
  - **Buy Now** and **Add to cart** actions backed by Redux + `redux-persist`.
  - **Product Reviews**: customer text reviews, star ratings, inline **Write a Review** form, and numbered customer review photos.
  - **Recommend** 4-column grid of related mobile phone tempered glass models.
- **Passwordless Phone + OTP Login (`/auth/signin`)**
  - No password required — users enter their mobile number (`Mo. Number`), request a 4-digit OTP, and verify to sign in via NextAuth.
- **Cart, Checkout & Profile (`/cart`, `/checkout`, `/profile/*`)**
  - Persistent shopping cart synced with MongoDB when signed in, shipping address management, and order tracking.

### Separate Admin Portal (`/admin/dashboard`)
- **Admin Dashboard (`/admin/dashboard`)**: Live store KPIs (Phone Models, Total Orders, Registered Users) and **Home Page Discount Marquee Banner** editor (edit discount text/badge or hide/remove the marquee).
- **Catalog Manager (`/admin/dashboard/product`)**: Summary stats, live search, company filter pills, and **Edit / View / Delete** actions.
- **Add / Edit Phone & Glass Types (`/admin/dashboard/product/create` & `/admin/dashboard/product/edit/[id]`)**:
  - Add one mobile phone model with any number of custom tempered glass types (e.g., 5 types for iPhone 11, 10 types for Samsung S25).
  - Upload unique images from your PC (saved locally to `public/uploads/`) or add image URLs per glass type.

---

## Tech Stack

- **Framework**: Next.js 13 (Pages Router), React 18, TypeScript
- **Styling**: Tailwind CSS (Color Therapy palette: Ocean Blue, Emerald Green, Coral/Amber-Orange, Deep Navy)
- **Database**: MongoDB with Mongoose (`Product`, `User`, `Order`, `Cart`, `Category`, `StoreSettings`)
- **Authentication**: NextAuth.js (Phone Number + OTP Credentials Provider)
- **State Management**: Redux Toolkit + Redux Persist

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Ensure `.env` contains your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/full-amazon-clone
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000). On first load, the database automatically seeds sample tempered glass products across Apple, Samsung, OnePlus, Google, Xiaomi, and Nothing.

4. **Production build (fastest navigation)**
   ```bash
   npm run build
   npx next start
   ```

---

## Useful Routes

| Route | Purpose |
| --- | --- |
| `/` | Customer Home / Landing Page |
| `/product/[slug]` | Product Page with glass type selector & reviews |
| `/auth/signin` | Phone + OTP Login / Signup |
| `/cart` & `/checkout` | Shopping Cart & Checkout |
| `/profile` & `/profile/orders` | Customer Account & Orders |
| `/admin/dashboard` | Admin Overview & Marquee Banner Settings |
| `/admin/dashboard/product` | Admin Catalog (Search, Filter, Edit, Delete) |
| `/admin/dashboard/product/create` | Add New Phone Model & Glass Types |
