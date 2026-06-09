# FlowFix — Plumbing Services Platform

A production-grade React single-page application for a plumbing company. Customers can browse services, read reviews, book appointments, and chat with an **AI assistant (FixBot)** powered by Google Gemini for instant answers and booking help.

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Routing | React Router v6 |
| Forms | react-hook-form + Zod |
| AI chat | Google Gemini API (streaming) |
| Styling | Tailwind CSS |
| Accessibility | axe-core (dev only) |

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, services overview, CTA |
| `/services` | Full service catalogue |
| `/reviews` | Customer reviews with tab filtering |
| `/about` | About the company |
| `/book` | Book a service appointment |
| `/ai` | **FixBot** — AI plumbing assistant chat |
| `/dashboard` | Operations dashboard (static page) |
| `/dashboard2` | Alternate dashboard view  (static page) |
| `/crm` | CRM / admin panel  (static page) |

## Getting Started

### Prerequisites

- **Node.js** >= 18
- A **Google Gemini API key** (free tier available at [aistudio.google.com](https://aistudio.google.com))

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env .env.local
```

Edit `.env.local` and add your Gemini API key:

```
VITE_GEMINI_API_KEY=your_key_here
```

### Run

```bash
npm run dev
```

Opens at `http://localhost:5173`.

### Build

```bash
npm run build
```

Output goes to `dist/`.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GEMINI_API_KEY` | **Yes** | Google Gemini API key for FixBot chat |
| `VITE_GEMINI_API_URL` | No | Gemini API base URL (default: `https://generativelanguage.googleapis.com/v1beta`) |
| `VITE_GEMINI_MODEL` | No | Model name (default: `gemini-3.5-flash`) |
| `VITE_API_URL` | No | Backend API URL (if connecting to one) |
| `VITE_GOOGLE_MAPS_KEY` | No | Google Maps API key (dashboard maps) |
| `VITE_CONTACT_PHONE` | No | Phone number displayed across the site |

## Key Features

- **FixBot AI assistant** — Ask plumbing questions in natural language; FixBot replies via streaming Gemini API with company-specific knowledge.
- **Book appointments** — Form with Zod validation, react-hook-form.
- **Reviews with live filtering** — Tab-based filtering by service type, search input.
- **Responsive design** — Mobile-first Tailwind layout with collapsible nav, bottom emergency CTA.
- **Accessibility** — axe-core integration in dev, semantic HTML, aria labels.
- **Error boundary** — Catches runtime errors per lazy-loaded page.

## Project Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer, Sidebars, EmergencyBar, MainLayout
│   └── ui/            # ChatWidget, MobileMenu, ErrorBoundary
├── data/              # Static content (reviews, services, team, etc.)
├── hooks/             # useGeminiChat, useBooking
├── pages/             # One folder per route
├── router/            # All route definitions
├── services/          # Gemini API client
├── types/             # Shared TypeScript interfaces
├── App.tsx            # Provider + router wrapper
└── main.tsx           # Entry point
```

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Type-check + production build
npm run preview  # Preview production build locally
```
