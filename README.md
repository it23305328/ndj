# Nalaka & Dasuni – Digital Wedding Invitation

A luxury, culturally inspired Sri Lankan digital wedding invitation built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Configuration

All wedding details (dates, times, venues, story, gallery images, and Google Maps links) are centralized in `src/data/weddingData.js`. Replace the `[To Be Announced]` placeholders with your confirmed details.

### RSVP Supabase Integration

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Create an `rsvps` table in Supabase with columns: `guest_name` (text), `contact_number` (text), `attendance` (text), `guest_count` (int4), and `message` (text).

If Supabase credentials are not provided, the RSVP form runs in **Demo Mode** and validates submissions locally without remote persistence.
