# Gnovi Cafe

Gnovi Cafe is a polished React and Vite cafe website for an Italian-inspired restaurant experience. The site includes a landing page, menu, gallery, reservations flow, contact details, animated page transitions, and a demo admin screen for viewing reservation requests.

## Features

- Responsive multi-page cafe website built with React Router
- Homepage with splash screen, hero, about, menu preview, gallery, testimonials, and reservation section
- Dedicated pages for menu, gallery, reservations, contact, and demo admin login
- Smooth scrolling with Lenis and scroll/page animations powered by GSAP and Motion
- Reservation form that stores requests in browser `localStorage`
- Demo admin view for checking submitted reservation requests
- Tailwind CSS v4 styling through the Vite plugin

## Tech Stack

- React 19
- Vite 8
- React Router
- Tailwind CSS
- GSAP and ScrollTrigger
- Motion
- Lenis
- Swiper
- React Icons

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL, usually:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
```

Runs the website locally with Vite hot module replacement.

```bash
npm run build
```

Creates a production build in `dist/`.

```bash
npm run preview
```

Serves the production build locally for review.

```bash
npm run lint
```

Runs ESLint across the project.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage with all major cafe sections |
| `/menu` | Full seasonal menu page |
| `/gallery` | Dining room and food gallery |
| `/reservations` | Reservation request form |
| `/contact` | Phone, email, location, and opening hours |
| `/login` | Demo admin reservation desk |

## Demo Admin Access

The admin page is a client-side demo. Use these credentials on `/login`:

```text
Username: admin
Password: admin123
```

Reservation requests are saved to browser `localStorage` under `gnoviReservations`. They are not sent to a server and will only be available in the same browser where they were submitted.

## Content and Assets

Most editable cafe content lives in:

```text
src/data/fallbackContent.js
```

Use this file to update the hero copy, about section, menu items, gallery titles, testimonials, phone number, email, location, opening hours, and social labels.

Local visual assets are stored in:

```text
src/assets/
```

The current fallback content also uses remote Unsplash image URLs when local menu images are not available.

## Project Structure

```text
src/
  animations/       GSAP animation helpers
  assets/           Logos, images, and videos
  components/       Shared website sections and layout pieces
  data/             Static cafe content
  hooks/            Site content and smooth-scroll hooks
  lib/              Reservation storage helpers
  pages/            Route-level page components
```

## Deployment

Build the project before deployment:

```bash
npm run build
```

Deploy the generated `dist/` folder to any static hosting provider that supports single-page apps, such as Vercel, Netlify, or a static web server. Configure the host to serve `index.html` for unknown routes so React Router pages work after refresh.


