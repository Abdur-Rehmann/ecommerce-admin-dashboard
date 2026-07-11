# eCommerce Admin Dashboard

A complete portfolio-ready **eCommerce admin dashboard** built with **Next.js 14, TypeScript, React, and Tailwind CSS**.

This project is designed for Upwork/client proposals where you need to show that you can build a clean, responsive, real-world admin panel for an online store.

## Features

- Modern admin login screen
- Protected dashboard routes using localStorage demo auth
- Dashboard overview with revenue, orders, customers, products, stock alerts, and recent activity
- Product management with add, edit, delete, search, category filter, featured flag, SKU, price, cost, and stock
- Orders management with order detail modal and editable fulfillment/payment status
- Customer directory with add/edit customer form
- Inventory management with low-stock and out-of-stock alerts plus quick stock actions
- Coupon management with create/edit coupon codes, discount types, usage limits, and expiry dates
- Analytics page with revenue charts, category performance, sales funnel, and KPI cards
- Settings page for store name, email, currency, tax, shipping fee, low stock threshold, and reset demo data
- Responsive sidebar and mobile-friendly UI
- No backend required for demo: data is stored in browser localStorage

## Tech Stack

- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- localStorage demo database

## Demo Login

```txt
Email: admin@demo.com
Password: password123
```

## Installation

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Build Check

```bash
npm run build
```

## Folder Structure

```txt
src/
  app/
    page.tsx
    dashboard/
      layout.tsx
      page.tsx
      products/page.tsx
      orders/page.tsx
      customers/page.tsx
      inventory/page.tsx
      coupons/page.tsx
      analytics/page.tsx
      settings/page.tsx
  components/
    dashboard/
    forms/
    layout/
    ui/
  lib/
    data.ts
    storage.ts
    types.ts
    utils.ts
```

## Notes

This is a polished demo project for portfolio use. For production, connect it with a real backend such as Firebase, Supabase, Laravel, Node.js/Express, WooCommerce REST API, Shopify Admin API, or a custom database.
