# Private Banking Platform

Security-first, single-operator private banking and wealth-management information platform.

## Status
Foundation build in progress. Architecture, data-model, API/security, and experience specifications are committed. A Next.js 15 UI scaffold and non-operational Client/Admin design previews are now present, with dedicated module workspaces for profile, client servicing, KYC, portfolio oversight, products, reports, documents, audit, and system settings. Authentication, database connectivity, protected APIs, and production operations are not implemented. This repository is public temporarily by owner decision. Never commit secrets, real client data, identity documents, production exports, private keys, or environment files.

## Product model
- One human operator: SUPER_ADMIN
- End users: CLIENT
- No relationship-manager, adviser, or compliance-officer roles
- Modular monolith; no microservices
- Target scale: up to 1,000 clients, low concurrency

## Planned stack
Next.js 15 App Router, React, strict TypeScript, Tailwind CSS, shadcn/ui, TanStack Table, Recharts, React Hook Form, Zod, Next.js Route Handlers and Server Actions, Prisma, PostgreSQL, Auth.js, MFA, private Supabase Storage, Vercel.

## Architecture and database design
- docs/01-architecture.md — system architecture, module boundaries, page map, RBAC
- docs/01-domain-er.md — conceptual domain ER model
- docs/01-rbac.md — role permission matrix and enforcement contract
- prisma/schema.prisma — initial relational schema
- prisma/seed.ts — idempotent two-role permission catalogue seed (does not create an admin)
- docs/02-data-dictionary.md — table catalogue and data semantics
- docs/02-indexing-migrations.md — indexes, PostgreSQL constraints, and migration controls

## Application foundation

The initial Next.js 15 App Router scaffold is now present under `src/app`.
- `/` — project landing page and preview entry point
- `/preview/client` — client dashboard design preview
- `/preview/admin` — operator dashboard design preview
- `/preview/client/profile` — structured profile-information preview
- `/preview/client/[section]` — client account, portfolio, holdings, transaction, document, statement, notification, message, and settings previews
- `/preview/admin/[section]` — dedicated client directory, KYC & risk, portfolio, product catalogue, reporting, document, audit, and system-settings workspaces

Responsive presentation:
- Desktop keeps the full navigation rail, multi-column dashboard layouts, and wide data-table structure.
- Tablet uses a compact icon rail and reflows workspace grids to preserve usable content width.
- Mobile uses a dedicated top bar and fixed primary navigation with a secondary More menu; it is not a compressed desktop layout.
- Empty table previews switch to readable field summaries on phones; full table headers remain available on larger screens.
- Narrow layouts are specifically tuned down to 320 CSS pixels, with horizontal scrolling limited to data regions where a full table is needed.
- Reduced-motion preferences and keyboard focus visibility are respected; keyboard users can skip repeated navigation, and the mobile More menu manages focus, Escape dismissal, and Tab navigation.
- Mobile module summaries use a two-column card layout with the final summary spanning the full row; supporting text contrast is tuned for legibility.

The preview routes are public and are not authenticated or authorized. They contain no live client or financial data; search, filtering, export, review, and configuration controls are intentionally disabled. No database or storage service is connected. These pages must not be treated as operational banking pages. Authentication and server-side authorization must be implemented before protected data or actions are added.

Local development:
1. Install Node.js 20.9+ and npm.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

Before any production deployment, run `npm run typecheck`, `npm run lint`, and `npm run build`, then complete the security and access-control implementation and tests.

## Application and experience specifications
- docs/03-api-auth.md — API conventions, Auth.js, MFA, authorization, audit, and private file access contract
- docs/04-client-admin-experience.md — Client/Admin page structure, UX behavior, responsive rules, and acceptance criteria

## Security baseline
1. Deny by default; authorize every protected operation on the server.
2. A client may access only records linked to their authenticated identity.
3. Never trust client-supplied user IDs, roles, ownership, balances, or approval states.
4. Financial records are append-only or corrected through traceable compensating entries.
5. Sensitive operations are audited with actor, action, target, timestamp, outcome, and correlation ID.
6. Uploaded files are private; issue short-lived signed URLs only after authorization.
7. Secrets and personal data must never be committed.
8. Informational portfolio values must not be represented as bank-held cash or executable trading balances.

## Delivery phases
1. Architecture, modules, page map, RBAC, conceptual ER
2. PostgreSQL model, Prisma schema, constraints, indexes, migrations
3. Auth, MFA, authorization, API contracts, audit and upload services
4. Client and admin modules
5. Deployment, operations, backup, restore, security verification

## Scope boundary
This is a wealth-management information system, not automatically a licensed bank, custodian, broker, payment institution, or source of guaranteed returns. Real-money custody, payment initiation, and trade execution require separately approved regulated integrations and legal review.
