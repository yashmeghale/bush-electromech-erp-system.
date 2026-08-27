# Bush Electromech ERP — Browser MVP

This is a browser-based Phase 1 prototype. It is designed to be deployed to Vercel without installing Node.js on the end user's machine.

## Local preview
Requires Node.js only for development: `npm install` then `npm run dev`.

## Demo login
Email: admin@bushelectromech.local
Password: ChangeMe123!

## Production next step
Connect Supabase/PostgreSQL for real authentication, users, departments, roles, permissions, inventory, orders and audit logs. The UI intentionally separates modules so permissions can be enforced server-side.
