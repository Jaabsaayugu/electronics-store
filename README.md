# Electronics Store Platform

A full-stack electronics retail platform with POS, inventory, sales, M-Pesa integration, branches, reporting, and customer management.

## Structure
- `backend/` - NestJS API server with Prisma
- `frontend/` - React + TypeScript + Tailwind dashboard and online store

## Setup
1. Install dependencies
   - `npm install`
2. Copy environment templates
   - `cp backend/.env.example backend/.env`
3. Configure `backend/.env`
4. Generate Prisma client
   - `npm run prisma:generate --workspace backend`
5. Start a local database
   - `npm run db:up`
6. Apply database migrations
   - `npm run prisma:migrate --workspace backend`
7. Start development servers
   - `npm run dev --workspace backend`
   - `npm run dev --workspace frontend`

## Core features
- Authentication & role-based access
- POS sales, returns, split payment
- M-Pesa STK Push integration and callback handling
- Inventory catalog, stock tracking, low-stock alerts
- Multi-branch support
- Sales and finance reporting
- Online storefront with checkout and customer accounts
