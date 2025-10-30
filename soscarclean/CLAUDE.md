# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a car wash booking system (Lavage Auto 41) built for a local French car washing service in the Loir-et-Cher department. It's a full-stack TypeScript application using Express backend with React frontend.

## Tech Stack

- **Backend**: Express.js with TypeScript, in-memory storage (MemStorage)
- **Frontend**: React 18 with TypeScript, Vite, Wouter for routing, TanStack Query
- **UI**: Tailwind CSS, Radix UI components, shadcn/ui
- **Database**: Drizzle ORM with PostgreSQL schema (though currently using in-memory storage)
- **Forms**: React Hook Form with Zod validation

## Key Commands

```bash
# Development
npm run dev                # Start dev server on port 5000

# Build & Production
npm run build             # Build both client and server
npm start                 # Run production server

# Type Checking
npm run check             # Run TypeScript type checking

# Database (if using PostgreSQL)
npm run db:push           # Push schema changes to database
```

## Architecture

### Server Structure
- `/server/index.ts` - Main server entry, sets up Express middleware and Vite integration
- `/server/routes.ts` - API endpoints for bookings, CSV export, and admin auth
- `/server/storage.ts` - In-memory storage implementation (can be swapped for database)
- `/shared/schema.ts` - Shared Zod schemas and Drizzle table definitions

### Client Structure
- `/client/src/App.tsx` - Main app with routing setup
- `/client/src/pages/` - Page components (Home, Services, Pricing, Reservation, Admin, etc.)
- `/client/src/components/ui/` - Reusable UI components from shadcn/ui

### API Endpoints
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - List bookings (supports status and search filters)
- `GET /api/bookings/:id` - Get single booking
- `PUT /api/bookings/:id/status` - Update booking status
- `GET /api/bookings/export/csv` - Export bookings as CSV
- `POST /api/auth/admin` - Admin authentication (uses ADMIN_PASSWORD env var)

## Data Models

### Booking
- Customer details (name, phone, email, address)
- Vehicle type (citadine/berline/utilitaire)
- Services array (exterior/interior/complete/premium)
- Date and time slot
- Status (nouvelle/confirmee/annulee)
- Total price

## Important Notes

- The app uses in-memory storage by default but has Drizzle ORM configured for PostgreSQL
- Admin password is stored in `ADMIN_PASSWORD` environment variable
- French localization throughout (UI text, error messages, date formats)
- Postal codes are validated to match Loir-et-Cher department (41xxx)
- CSV export includes BOM for Excel compatibility with French characters

## Development Tips

- Server runs on the port specified in `PORT` env var (default 5000)
- In development, Vite middleware handles client assets
- In production, static files are served from `dist/public`
- All API routes are prefixed with `/api`
- Response logging is automatic for API routes (truncated at 80 chars)