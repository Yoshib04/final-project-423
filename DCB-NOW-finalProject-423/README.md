# DCB NOW — Portfolio & Client Content Workspace

**Live Site (Web4):** `https://in-info-web4.luddy.indianapolis.iu.edu/~ysbaruch/DCB-NOW-finalProject-423/`

### If this doesnt work open through network server

## Project Overview

DCB NOW is a full-stack CRUD web application built for **Digital Content Branding (DCB NOW, LLC.)**. It combines a public-facing media portfolio with a private, role-based client delivery portal and studio Admin Hub powered by **React**, **Tailwind CSS**, and **Firebase (Authentication + Cloud Firestore)**.

---

## Main Features

### Public Showcase

- **Home, About Us, FAQ, & Contact:** Overview of studio services (photography, videography, drone, websites, and branding), showreel modal, and direct inquiry page.
- **Our Work & Featured Content:** Browse media across Photography, Drone, Vertical Reels, Horizontal Content, and Websites/Brand with interactive category filters and watermarked preview modals.
- **Dark / Light Theme:** Built-in theme switcher saved across sessions.

### Authentication & Access Control

- **Firebase Auth:** Supports Google Sign-In, Email/Password registration with verification, and password resets.
- **Request Account Flow:** Prospective clients can submit project details and service needs for admin approval before gaining portal access.

### Client Portal (Approved Companies)

- **Your Content Hub:** Private dashboard showing only that company's photos, videos, website staging links, and brand assets.
- **Watermarked vs. Released Files:** Unreleased items display protective `DCB NOW` watermarks with downloads disabled; released deliverables unlock unwatermarked previews and downloads.
- **Client Interactions:** Favorite items, hide/remove items from a personal view, and submit star ratings/reviews.

### Admin Hub (Studio Management)

- **Account Management:** Create or invite companies, approve/decline access requests, edit profiles, deactivate accounts, or permanently delete companies.
- **Company Content Manager:** Queue media uploads, toggle company-wide watermarks, bulk-update visibility (`visible`/`hidden`) and release status (`released`/`preview`/`not_released`), and delete assets.
- **Featured Curation:** Publish or remove studio library photos for the public Featured Work gallery.

---

## How CRUD Works with Firebase

- **Create:** Submit account requests, create company accounts, upload asset records, add client reviews, and log studio activity in Firestore.
- **Read:** Fetch public featured photography/reviews and scope private company/asset queries to verified owners or admins.
- **Update:** Edit company profiles, toggle account status/watermarks, bulk-edit asset visibility/release states, favorite assets, and approve/reject requests.
- **Delete:** Permanently remove company accounts or selected media deliverables from Firestore.

---

## Tech & Design Choices

- **Frontend:** React + Vite using `.jsx`/`.js` modules (`src/firebase.js` for SDK setup, `src/model.js` for Auth/Firestore helpers, and `WorkspaceContext.jsx` for app state).
- **Styling:** Tailwind CSS to match the studio proposal's editorial typography, card layouts, and dark/light theme.
- **Backend & Security:** Firebase Authentication and Cloud Firestore with `firestore.rules` enforcing verified emails (`email_verified`), company ownership checks, and admin-only mutations.
- **Hosting:** Built into static files (`dist/`) with Vite for Web4 deployment.

---

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Set up environment variables:**
   Copy `.env.example` to `.env` in the root folder and fill in your Firebase web config values (`VITE_FIRESTORE_*`) and `VITE_ADMIN_EMAIL`.
3. **Deploy Firestore rules & indexes:**
   ```bash
   firebase login
   firebase deploy --only firestore:rules,firestore:indexes
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`. Sign in with the admin email and click **Sync Sample Data to Firestore** in the Admin Hub to populate starter collections.
5. **Build for Web4:**
   ```bash
   npm run build
   ```
   Upload the contents inside `dist/` to Web4 via FileZilla and add your Web4 domain under **Firebase Console → Authentication → Settings → Authorized domains**.
