# Apna Islamabad Homes

Apna Islamabad Homes is a full-stack real-estate platform for verified Islamabad property, projects, local guides, enquiries, owner submissions, saved properties, editorial content, and protected administration.

The implementation uses the user-selected OpenAI Sites delivery path: Vinext (the Next.js App Router model on Vite), React 19, strict TypeScript, Tailwind CSS, Cloudflare D1, R2, and Sites hosting. Domain and service boundaries are intentionally portable if a later delivery phase requires conventional Next.js, PostgreSQL/Prisma, and Vercel.

## Product surfaces

- Premium responsive homepage in the required 14-section order
- Shareable property search for sale and rent with filters, sorting, and pagination
- Property detail pages with galleries, structured facts, agent context, similar inventory, and enquiry flows
- Project, agent, blog, and Islamabad location directories with dynamic metadata and structured data
- Eight-step owner property submission with validated R2 photo staging and D1 persistence
- Contact, inquiry, newsletter, favorites, and media APIs
- Sign in with ChatGPT for identity-aware favorites and protected administration
- Server-enforced `SUPER_ADMIN`, `ADMIN`, `AGENT`, and `EDITOR` roles
- Admin inventory, live database metrics, leads, media, content, users, newsletter, and settings views
- Sitemap, robots, canonical metadata, Open Graph/X card, 404, loading, error, and empty states

## Architecture

Public reads are server-rendered from a typed Islamabad catalogue. During D1 initialization that catalogue is seeded into the managed database with stable IDs, so favorites and admin inventory use real foreign-key-backed records. User-generated records are always persisted to D1. Media bytes live in R2; searchable media metadata lives in D1.

This is not yet a complete CMS publishing loop: public property, project, agent, and article pages still read the typed catalogue rather than D1. Back-office changes therefore do not appear on the public site until the public data adapter is connected. Most non-property admin sections are currently operational views rather than complete create/edit workflows. Treat both gaps as release blockers for a business-managed launch.

Write flow:

```text
Route handler
  → content-size / rate-limit checks
  → Zod validation
  → SIWC identity and server role authorization where required
  → domain service
  → prepared D1 statements / R2 operations
  → safe response or sanitized error
```

Key boundaries:

- `app/`: public, account, admin, API, metadata, and error routes
- `components/`: layout, domain cards, galleries, search, forms, admin, and SEO UI
- `lib/data.ts`: realistic Islamabad catalogue outside presentation components
- `lib/domain.ts`: public domain types
- `lib/server/`: D1/R2 access, authorization, services, rate limits, and safe errors
- `lib/validation/`: reusable request schemas
- `db/schema.ts`: Drizzle schema used to generate reviewed migrations
- `drizzle/`: generated SQL migrations
- `tests/`: unit tests for formatting, search, and validation

## Requirements

- Node.js `>=22.13.0`
- npm
- OpenAI Sites runtime for deployed D1/R2 bindings and SIWC dispatch routes

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows, copy `.env.example` to `.env.local` with your normal file manager or PowerShell. The scripts use `cross-env`, so development and build commands work across platforms.

## Environment variables

All supported keys are documented in `.env.example`.

The verified Islamabad office, phone, email, opening hours, WhatsApp number, and owner-approved opening message have defaults and remain overridable through environment values. Social actions stay hidden until the business owner supplies and verifies those separate details.

For the first administrator, set:

```text
APNA_ADMIN_EMAILS=verified-owner@example.com
```

Use a comma-separated allowlist when more than one bootstrap administrator is required. On first authenticated access, a matching SIWC email receives the `SUPER_ADMIN` role in D1. Remove the bootstrap allowlist after roles are established through the intended operational process.

Never commit `.env.local`, database URLs, email provider keys, access tokens, or admin credentials.

## Database and storage

`.openai/hosting.json` declares:

- `DB`: Sites-managed D1 structured storage
- `MEDIA`: Sites-managed R2 object storage

Runtime initialization creates tables and indexes idempotently with prepared statements, seeds roles and published catalogue properties, and runs `PRAGMA optimize`. Drizzle remains the versioned schema source for generated migrations.

After changing `db/schema.ts`:

```bash
npm run db:generate
```

Inspect every generated SQL file in `drizzle/` before deployment. Never make destructive schema changes without a migration and data-impact review.

## Authentication and authorization

Sites dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, and `/callback`. Do not add application routes for them.

- Public content remains anonymous-compatible.
- Favorites and account pages require SIWC identity.
- `/admin` requires SIWC plus a persisted `SUPER_ADMIN` or `ADMIN` role.
- API authorization is repeated server-side; hiding an interface control is never treated as authorization.
- Media writes allow the role set defined by the media policy, while administrative property writes require an admin role.

## Development and quality checks

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Tests cover Pakistani price/area formatting, shared property search behavior, pagination bounds, property-ID lookup, newsletter state rules, lead persistence, streamed request-size enforcement, media authorization, rate limiting, spam honeypot validation, and public submission normalization.

## Deployment

This repository is configured for OpenAI Sites. The expected workflow is:

```text
feature work → local checks → saved Sites version → private production deployment → review → corrected version → approved public/domain release
```

Sites owns the real D1/R2 resources and applies the deployment wiring declared in `.openai/hosting.json`. Configure verified runtime values through Sites rather than committing secrets.

The canonical production domain is read from `NEXT_PUBLIC_SITE_URL` and defaults to `https://apnaislamabadhomes.com`. Do not hard-code preview deployment URLs.

### Vercel/PostgreSQL note

The original product brief also describes a separate conventional Vercel/PostgreSQL target. This Sites branch does not claim Vercel deployment parity. A Vercel phase should replace the Sites worker/storage adapters with PostgreSQL/Prisma and a Vercel-compatible media provider while retaining the domain, validation, service, and component boundaries.

## Admin operations

1. Configure the server-only `APNA_ADMIN_EMAILS` runtime value with the verified owner email.
2. Deploy the site privately.
3. Sign in through the Sites-managed ChatGPT flow.
4. Visit `/admin` to initialize the identity and role.
5. Confirm live D1 counts and role enforcement. Do not rely on the admin property form for public publishing until the public catalogue reads from D1.
6. Supply and verify the public contact/site settings before changing access or attaching a custom domain.

## Media rules

- JPEG, PNG, and WebP only
- Strict size and count limits
- Generated object keys rather than user-controlled paths
- Bytes in R2; metadata and ownership in D1
- Public owner-submission images remain privately staged until reviewed
- Alt text is required in the managed publishing workflow

## Security

See `SECURITY.md` for trust boundaries, reporting guidance, and operational safeguards.
