# MH Mart Kalash Crockery

A full-stack grocery and crockery storefront for **MH Mart Kalash Crockery**, a local store in Faisalabad, Pakistan. Built with React, TypeScript, and Firebase, it gives customers a browsable catalog with cart and checkout, and gives the store owner a real-time admin dashboard to manage orders and products without touching code.

## Features

**Storefront**
- Product catalog organized by category (Cleaning & Household, Sanitary & Personal Care, Biscuits & Snacks, Ice Cream & Frozen Items, Crockery & Kitchen Items)
- Search and category filtering
- Cart with quantity controls and stock limits, persisted to local storage
- Checkout with Cash on Delivery, JazzCash, or Easypaisa
- Customer accounts via email/password or Google sign-in, with email verification

**Admin Dashboard**
- Real-time orders view with status management (pending → processing → dispatched → delivered, or cancelled)
- Full product management: add, edit, delete, and filter products by category
- One-click import of the default product catalog into Firestore
- Access restricted to accounts flagged as admin in Firestore

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS (via CDN), Lucide icons
- **Backend:** Firebase (Firestore for data, Firebase Auth for users)
- **Hosting:** Firebase Hosting

## Project Structure

```
.
├── App.tsx                  # Root component, routing/view state, cart logic
├── index.tsx                # React entry point
├── firebase-config.ts       # Firebase app, Firestore, and Auth initialization
├── types.ts                 # Shared TypeScript types (Product, Order, UserProfile, etc.)
├── constants.ts              # Default product catalog and category list
├── components/
│   ├── Auth.tsx              # Sign up / sign in / Google auth UI
│   ├── Button.tsx            # Reusable button component
│   └── ProductCard.tsx       # Product card with add-to-cart
├── pages/
│   └── AdminPanel.tsx        # Admin dashboard (orders + products tabs)
├── services/
│   ├── authService.ts        # Sign up, sign in, Google auth, profile sync
│   ├── cartService.ts        # Local storage cart persistence
│   ├── orderService.ts       # Submit orders, subscribe/update/delete (admin)
│   └── productService.ts     # Firestore CRUD for products
├── firestore.rules           # Firestore security rules
└── firestore.indexes.json    # Firestore composite indexes
```

## Prerequisites

- Node.js 18 or later
- A Firebase project with **Firestore** and **Authentication** enabled (Email/Password and Google sign-in providers)

## Getting Started

1. **Clone the repo**
   ```bash
   git clone https://github.com/<your-username>/mh-mart-kalash-crockery.git
   cd mh-mart-kalash-crockery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**

   The Firebase web config currently lives directly in `firebase-config.ts`. Replace the values there with your own Firebase project's config (found in Firebase Console → Project Settings → General → Your apps):
   ```ts
   const firebaseConfig = {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "...",
   };
   ```
   In the Firebase Console, enable the **Email/Password** and **Google** sign-in providers under Authentication → Sign-in method.

4. **Run the app locally**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## Firebase Setup

This repo includes `firestore.rules` and `firestore.indexes.json` ready to deploy:

```bash
firebase login
firebase use --add        # select your Firebase project
firebase deploy --only firestore:rules,firestore:indexes
```

Security rules summary:
- **users** — each user can read/update only their own profile; `isAdmin` can never be changed from the client
- **orders** — anyone can create an order (guest checkout supported); only admins can read, update, or delete orders
- **products** — publicly readable; only admins can create, update, or delete

## Granting Admin Access

New accounts are never admins by default. To make a user an admin:

1. Have them sign up normally (this creates a `users/{uid}` document in Firestore)
2. In the Firebase Console, open Firestore → `users` → their document
3. Set `isAdmin` to `true`

They'll see the admin dashboard automatically on their next sign-in.

## Loading Initial Products

The storefront falls back to a built-in default catalog (`constants.ts`) until real products exist in Firestore. To seed the database with that same catalog:

1. Sign in as an admin and open the admin dashboard
2. Go to the **Products** tab
3. Click **Import Default Products** (only shown while the `products` collection is empty)

From there, products can be added, edited, or removed directly from the dashboard.

## Available Scripts

| Command           | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Start the local development server   |
| `npm run build`    | Build for production into `dist/`    |
| `npm run preview`  | Preview the production build locally |

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

## License

This project is privately maintained for MH Mart Kalash Crockery. Add a license here if you intend to open-source it.