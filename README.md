# Classical Indian Dance Academy Website

A responsive, mobile-first website for a classical Indian dance academy teaching **Bharatanatyam**, **Kuchipudi**, and **Kathakali** across **Chintalapudi**, **Jangareddygudem**, and **Koyyalagudem**, built on **Next.js 15 (App Router)**, **React Three Fiber**, **Framer Motion**, **GSAP**, and **Tailwind CSS** (with an optional Express/MongoDB backend in `/server`).

---

## How to Run Locally

```bash
# 1. Install workspace dependencies
npm install

# 2. Start both the Next.js frontend and Express API
npm run dev
```

- **Frontend:** `http://localhost:3000`
- **Branch Pages:**
  - `http://localhost:3000/branches/chintalapudi`
  - `http://localhost:3000/branches/jangareddygudem`
  - `http://localhost:3000/branches/koyyalagudem`
- **Class Detail Pages:**
  - `http://localhost:3000/classes/bharatanatyam`
  - `http://localhost:3000/classes/kuchipudi`
  - `http://localhost:3000/classes/kathakali`

---

## How to Replace Placeholder Content

All editable content lives in **one central configuration file**:
- **[client/src/data/academyConfig.ts](client/src/data/academyConfig.ts)**

Search for `TODO:` in that file to replace:
1. `academyName`, `shortName`, `logoUrl`, `establishedYear`
2. `teacher` (`fullName`, `photo`, `experienceYears`, `specializations`, `achievements`)
3. `classes` (photos and training videos for Bharatanatyam, Kuchipudi, Kathakali)
4. `gallery` (performance photos and videos)
5. `branches` (Chintalapudi, Jangareddygudem, Koyyalagudem — addresses, timings, phone/WhatsApp, maintainer name & photo, Google Maps coordinates/links, studio photos & videos)
6. `contact` (`phone`, `whatsappNumber`, `email`, `socialLinks`, and `formspreeEndpoint`)

### Admission Form Handler (Formspree)
The Admission Application Form in `ContactSection.tsx` supports **Formspree** out of the box (with automatic fallback to the local `/api/v1/enquiries` endpoint during development):
1. Create a free form at [formspree.io](https://formspree.io).
2. Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId` to `client/.env.local` (or paste it directly in `academyConfig.ts`).
3. Students/parents can also click **"Send via WhatsApp"** to send the filled application straight to your WhatsApp number.

---

## Deployment (Vercel / Netlify)

### Vercel (Recommended for Next.js)
1. Push your repository to GitHub/GitLab.
2. Import the repo into **Vercel** and set the **Root Directory** to `client`.
3. Add environment variable `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (and `NEXT_PUBLIC_SITE_URL`).
4. Click **Deploy**.

### Netlify
1. Connect your repository in **Netlify**.
2. Set **Base directory** to `client`, **Build command** to `npm run build`, and use the Netlify Next.js Runtime plugin.
3. Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in Site Environment Variables and deploy.
