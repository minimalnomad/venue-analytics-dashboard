# 📊 Venue Analytics Dashboard

A real-time analytics dashboard for hospitality venues — track revenue, orders, customer insights, and deal performance. Built with React, TypeScript, Firebase, and Recharts.

**[Live Demo →](https://venue-analytics-dashboard.web.app)**

Click "Try Demo" to explore with pre-seeded data — no signup needed.

## Screenshot

<img width="2784" height="2120" alt="venue-analytics-dashboard" src="https://github.com/user-attachments/assets/79c54ff2-2c6d-4260-9ec6-dd75bfc92d1e" />


## Features

- **Real-time KPIs** — Revenue, orders, covers, and average spend with week-over-week comparison
- **Revenue & Orders charts** — Interactive area and bar charts with time range filtering (7D/30D/90D)
- **Peak Hours heatmap** — Visual grid showing order intensity by day and hour
- **Customer Insights** — New vs returning breakdown, spend distribution, top customers table
- **Deals management** — Track active/past deals, create new deals with Firestore write
- **Firebase Auth** — Email/password, Google OAuth, and anonymous demo mode
- **Dark/Light mode** — Theme toggle with CSS custom properties
- **Mobile responsive** — Fully usable on phone, tablet, and desktop

## Tech Stack

| Layer      | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | React 18 + TypeScript                   |
| Build      | Vite                                    |
| Styling    | Tailwind CSS v4 + CSS custom properties |
| Charts     | Recharts                                |
| Backend    | Firebase (Firestore + Auth + Hosting)   |
| State      | React hooks + Firestore onSnapshot      |
| Routing    | React Router v6                         |
| Deployment | Firebase Hosting                        |

## Architecture Decisions

- **Firestore onSnapshot** — Real-time data subscription instead of polling. Dashboard updates instantly when data changes in Firestore
- **Token-based design system** — CSS custom properties for colors, spacing, and shadows enable dark/light theming with a single attribute toggle
- **Component-driven** — Reusable UI primitives (Card, Button, Badge, Skeleton) separated from feature components
- **Custom hooks per domain** — `useVenueData`, `useCustomerData`, `useDealsData` each manage their own Firestore subscription and derived state
- **Data seeder** — Node.js script generates 90 days of realistic Australian restaurant data with day-of-week and time-of-day patterns

## Data Model

venues/{venueId}
├── orders/{orderId} — timestamp, items, total, covers, customerId, dealId
├── customers/{id} — name, email, visits, totalSpend, firstVisit, lastVisit
└── deals/{dealId} — name, discount%, dates, redemptions, isActive

## AI Usage

This project was built with AI assistance:

- **Claude** — PRD drafting, architecture planning, step-by-step implementation guide, debugging
- **Cursor** — Code autocompletion, refactoring, inline suggestions

Design decisions, UX flows, data modeling, and architectural choices were made by me. AI accelerated implementation without compromising understanding.

## Getting Started

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/venue-analytics-dashboard.git
cd venue-analytics-dashboard

# Install
npm install

# Environment variables
cp .env.example .env.local
# Add your Firebase config values

# Seed demo data
npm run seed

# Run
npm run dev
```

## Environment Variables

| Variable                            | Description                  |
| ----------------------------------- | ---------------------------- |
| `VITE_FIREBASE_API_KEY`             | Firebase API key             |
| `VITE_FIREBASE_AUTH_DOMAIN`         | Firebase Auth domain         |
| `VITE_FIREBASE_PROJECT_ID`          | Firebase project ID          |
| `VITE_FIREBASE_STORAGE_BUCKET`      | Firebase storage bucket      |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID`              | Firebase app ID              |

## License

MIT
