# School + Hostel Website & Fee Dashboard

One website for a school owner who runs both a school and a hostel.

- **Public website:** Home, School page, Hostel page, Gallery, Admission enquiry, Contact
- **Login portal:** Admin (owner), Teacher, Parent
- **Fee dashboard:** Paid / Partial / Pending / Overdue per student (~4,000 students)

## Stack
- Next.js (hosted on Cloudflare)
- Supabase (Postgres, Auth, Row-Level Security)

## Build phases
1. Setup and first deploy  <-- current (Next.js + Tailwind scaffolded)
2. Public website
3. Database and login
4. Fee dashboard
5. Data, reports and testing
6. Go-live and handover

See `docs/School_Hostel_Website_Workflow.pdf` for the full workflow.

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Export
Admin → Export downloads students, fees, payments, attendance and enquiries as Excel files (filtered by date or class), plus a one-file backup.

_Scope for now: school pages only (hostel skipped)._
