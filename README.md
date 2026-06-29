# RecipeHub — Recipe Sharing Platform (Client Side)

RecipeHub is a full-featured, responsive web application built with **Next.js 15 (App Router)** and **Tailwind CSS**. It serves as the frontend client for food enthusiasts to browse, publish, purchase, and manage culinary recipes.

---

## Key Features

1. **Authentication System**:
   - Custom credentials register and login with strict password validations.
   - Built-in integration for Google Social Logins.
   - Persistent logged-in session cookies (HTTPOnly, cross-origin safe).

2. **Dashboard Controls**:
   - **User Dashboard**: Overview counters, personal recipe manager, favorites manager, purchase logs, and profile updating.
   - **Admin Dashboard**: Block/unblock users, delete/edit/feature recipes, dismiss flag reports, and review transaction logs.

3. **Stripe Payments Integration**:
   - Upgrade to Premium member to unlock unlimited uploads.
   - Buy individual premium recipes using Stripe Checkout.

4. **Additional Visual Highlights**:
   - Fully responsive, mobile-first design.
   - Dynamic dark/light theme switching toggle.
   - Entrance and stagger card animations powered by Framer Motion.
   - Celebration canvas-confetti upon payment success confirmations.

---

## Technical Stack

- **Core**: Next.js 15, React, JavaScript
- **Styling**: Tailwind CSS, React Icons
- **Animation**: Framer Motion, Canvas Confetti
- **Payments**: @stripe/stripe-js
- **Auth Client**: Better Auth React Client

---

## Installation & Running Locally

### 1. Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 2. Install dependencies
Run the following command inside the client root folder:
```bash
npm install
```

### 3. Setup Environment Configuration
Create a `.env` file in the client root folder:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Run Development Server
Start the client server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in the browser.
