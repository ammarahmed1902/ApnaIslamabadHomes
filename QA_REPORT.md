# Apna Islamabad Homes — Full-Stack QA Report

**Assessment date:** 14 August 2026 (Asia/Karachi)  
**Application:** Apna Islamabad Homes  
**Private Sites production URL:** `https://apna-islamabad-homes.ammarzerobyte.chatgpt.site`  
**Canonical business URL configured in source:** `https://apnaislamabadhomes.com`  
**QA scope:** source architecture, automated gates, public UI, responsive behavior, browser compatibility, search, forms, APIs, D1/R2 data paths, authentication/authorization, security, accessibility, SEO, performance, and Sites deployment.

## 1. Executive Summary

The public-facing website is polished, responsive, and substantially more robust after this QA cycle. All automated release gates pass, the public route catalogue returns controlled responses, search/sort/filter/pagination behavior is shareable and stable, conversion links contain the verified owner contact data, and the tested Chrome, Edge, Firefox, and WebKit layouts do not overflow at the required widths. Twenty-six functional, accessibility, SEO, data-integrity, and security defects were corrected and regression-tested.

The platform is **not ready for a public business launch**. The decisive blocker is architectural: public properties, projects, agents, and articles are still rendered from a typed seed catalogue, while admin writes go to D1. An administrator can therefore change database inventory without changing the public website. In addition, most non-property admin sections are read-only, the production database has no assigned admin role, the visible catalogue contains demonstration people/listings presented with trust labels, the custom domain is not attached, and email ownership is not verified for newsletter signups.

The owner-requested white footer with the supplied transparent colored logo is treated as an approved brand decision. It intentionally supersedes the older brief line requesting a navy footer and white logo; it is not recorded as a defect.

## 2. Overall Quality Score

**74 / 100 — NOT READY**

| Quality area                  | Score | Notes                                                                                           |
| ----------------------------- | ----: | ----------------------------------------------------------------------------------------------- |
| Public UI and responsive UX   | 17/18 | Strong across the required width matrix; physical-device handoff remains untested.              |
| Search, conversion, and forms | 13/15 | Core flows work; newsletter lacks mailbox confirmation.                                         |
| Backend and data integrity    |  9/14 | D1/R2 validation is sound, but public reads are disconnected from admin data.                   |
| Admin and authentication      |  3/12 | Server guards exist; CRUD is incomplete and production has no assigned admin.                   |
| Security                      | 11/13 | Seven formal findings remediated or reduced; scheduled storage lifecycle/global quota remain.   |
| Accessibility                 |   8/9 | Modal/menu/form/landmark regressions fixed; no assistive-technology user session was run.       |
| SEO and content trust         |   7/9 | Metadata/JSON-LD/sitemap/robots are present; custom domain and demo trust content block launch. |
| Performance and assets        |   4/7 | Stable CLS and improved payloads, but mobile lab LCP remains above target.                      |
| Deployment and operations     |   2/3 | Private Sites deployment works; public domain and admin bootstrap are incomplete.               |

## 3. Launch Recommendation

**Not Ready.** Keep the Sites deployment private until all HIGH items QA-001 through QA-005 are closed and the owner acceptance tests in QA-010 are completed.

### Blockers / high-priority release gates

1. Connect public catalogue queries to the same D1/service layer used by admin writes.
2. Complete server-authorized CRUD/publishing workflows for projects, agents, articles, users/settings, and property editing.
3. Replace or explicitly label demonstration listings, projects, agents, testimonials, and trust badges with owner-verified production content.
4. Configure a verified administrator bootstrap, assign roles in D1, remove the bootstrap allowlist, and complete real SIWC/RBAC acceptance tests.
5. Attach and verify `apnaislamabadhomes.com`, then approve the intended public access mode.

## 4. Architecture Inspected

| Layer           | Implementation                                                             | QA conclusion                                                                         |
| --------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Rendering       | Vinext `1.0.0-beta.5`, Next App Router model, React `19.2.8`, Vite `8.2.1` | Builds and renders successfully on Sites.                                             |
| Language/UI     | Strict TypeScript `5.9.3`, Tailwind `4.3.3`, Lucide                        | Lint/typecheck clean.                                                                 |
| Public data     | Typed catalogue in `lib/data.ts`                                           | Fast and deterministic, but not an operational CMS source.                            |
| Structured data | Cloudflare D1 through prepared statements/Drizzle schema                   | Integrity and bounded read/write paths tested.                                        |
| Media           | Private/public R2 objects plus D1 metadata                                 | Authorization and streamed size enforcement fixed; lifecycle remains opportunistic.   |
| Identity        | Sites-managed Sign in with ChatGPT (SIWC)                                  | Anonymous/protected boundaries are present; real owner session acceptance is pending. |
| Authorization   | Persisted `SUPER_ADMIN`, `ADMIN`, `AGENT`, `EDITOR` roles                  | Server checks exist; production `user_roles` currently has zero rows.                 |
| Validation      | Zod at API boundaries                                                      | Negative, Unicode, size, dedupe, consent, and confirmation cases covered.             |
| Hosting         | OpenAI Sites with `DB` and `MEDIA` bindings                                | Private production deployment is the selected target.                                 |
| Vercel          | Not implemented in this Sites branch                                       | Separate future delivery target; no Vercel parity is claimed.                         |

### Important data-flow finding

```text
Public pages ──> lib/data.ts typed seed catalogue

Admin/API writes ──> services ──> D1
                               └─> R2 for media
```

The two branches do not meet for public publishing. This is the principal release blocker.

## 5. Environments and Tools

| Item                    | Coverage                                                                                             |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| Local runtime           | Windows, Node `26.3.0`, npm `11.13.0`                                                                |
| Production-like runtime | Local Vinext production server                                                                       |
| Hosted runtime          | Owner-only Sites production deployment with live D1/R2 bindings                                      |
| Chromium                | Chrome `151.0.7922.108`; Edge `151.0.4129.78`                                                        |
| Firefox                 | Official Playwright Firefox engine                                                                   |
| Safari compatibility    | Official Playwright WebKit engine; no physical iPhone/iPad                                           |
| Responsive widths       | 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920 px                                         |
| Security                | Formal repository scan, source-to-sink validation, focused security tests, runtime D1/R2 simulations |
| Data                    | Local D1 integrity checks and read-only live Sites database inspection                               |

## 6. Final Automated Gates

| Gate                            | Result      | Evidence                                                        |
| ------------------------------- | ----------- | --------------------------------------------------------------- |
| Install / dependency graph      | PASS        | Lockfile resolves on Node 26.                                   |
| Unit/integration/security tests | PASS        | 23/23 tests passed.                                             |
| TypeScript                      | PASS        | `tsc --noEmit` returned zero errors.                            |
| ESLint                          | PASS        | Project lint returned zero errors.                              |
| Production build                | PASS        | Vinext/Vite production bundle completed and emitted all routes. |
| Diff hygiene                    | PASS        | No whitespace errors; only Windows line-ending notices.         |
| Production dependency audit     | PASS        | `npm audit --omit=dev`: 0 vulnerabilities.                      |
| Full dependency audit           | CONDITIONAL | 6 development/toolchain advisories remain: 2 high, 4 moderate.  |

## 7. Public Route and Status Matrix

All listed public routes were loaded, visually checked on representative desktop/mobile sizes, and included in the internal-link/status crawl.

| Route group        | Routes tested                                                          | Result                                                                       |
| ------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Home               | `/`                                                                    | PASS                                                                         |
| Property discovery | `/buy`, `/rent`, `/properties`                                         | PASS                                                                         |
| Property detail    | `/property/sunlit-5-bedroom-home-f-11-islamabad` and invalid slug      | PASS; invalid slug is controlled 404                                         |
| Projects           | `/projects`, valid detail, invalid detail                              | PASS                                                                         |
| Agents             | `/agents`, valid profile, invalid profile                              | PASS                                                                         |
| Blog               | `/blog`, valid article, invalid article                                | PASS                                                                         |
| Islamabad guides   | `/islamabad` plus six guide slugs                                      | PASS                                                                         |
| Company/conversion | `/about`, `/contact`, `/list-your-property`                            | PASS                                                                         |
| Legal              | `/privacy`, `/terms`                                                   | PASS                                                                         |
| Private account    | `/favorites`, `/account`                                               | PASS: anonymous users redirect to SIWC                                       |
| Administration     | `/admin` and all admin children                                        | PASS boundary: anonymous users redirect; usable admin role is not configured |
| Metadata           | `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/favicon.ico` | PASS after fixes                                                             |
| Unknown URL        | `/random-page`                                                         | PASS: controlled 404                                                         |

## 8. Browser, Responsive, and Interaction Results

- Fifty-five route/viewport combinations across five major public journeys and eleven widths returned exactly one `<main>`, exactly one H1, and no horizontal overflow.
- Chrome: home, listing, property, contact, owner submission, search history, gallery, menu, conversion URLs, and network console tested.
- Firefox: the five critical public journeys passed at 375×812 with no errors, warnings, overflow, or landmark duplication.
- WebKit: the five critical public journeys passed at 390×844; menu open/Escape/focus restoration passed after hydration.
- Edge: critical route smoke and responsive layout are recorded in the final browser evidence section.
- Mobile menu is a modal dialog, traps focus, inerts page content, closes with Escape, and restores the exact trigger.
- Property gallery is modal, traps focus, supports arrows/Escape, retains the active control on slide change, and restores its opener.
- No anonymous `/api/favorites` request is made while cards render.
- WhatsApp URL contains the verified number, encoded starter text, property title, property ID, and canonical property URL. Phone and email use `tel:` and `mailto:`.
- Browser back/forward preserves search query state.
- Physical Android dialer, WhatsApp application, iPhone dialer, and on-screen-keyboard behavior remain owner-device acceptance tests.

## 9. Search, Sort, Filter, and Pagination Results

| Scenario                                   | Result                                                |
| ------------------------------------------ | ----------------------------------------------------- |
| No filters                                 | PASS                                                  |
| Location only                              | PASS                                                  |
| Property type only                         | PASS                                                  |
| Purpose, location, type combined           | PASS                                                  |
| Price low-to-high / high-to-low            | PASS; first result changed according to numeric value |
| Bedrooms / bathrooms                       | PASS                                                  |
| Min/max area with unit                     | PASS after implementation                             |
| Minimum price greater than maximum         | PASS after fix; controlled user alert                 |
| Minimum area greater than maximum          | PASS after fix; controlled user alert                 |
| Nonexistent location / empty result        | PASS; useful empty state                              |
| URL refresh                                | PASS; query persists                                  |
| Back/forward history                       | PASS                                                  |
| `page=0`, negative, nonnumeric, fractional | PASS after normalization fix                          |
| Large page number                          | PASS; bounded/empty navigation behavior               |
| Pagination with filters                    | PASS; filters and sort preserved                      |

## 10. API, Form, and Database Results

### Public writes

| Flow                      | Valid request                                     | Invalid request                                | Dedupe / abuse control                                            | Persistence                     |
| ------------------------- | ------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------- | ------------------------------- |
| Contact                   | PASS                                              | 422 with safe field errors                     | Rate limit + dedupe                                               | D1                              |
| Property inquiry          | PASS                                              | 422                                            | Duplicate returns existing result                                 | D1 with canonical property UUID |
| Owner property submission | PASS                                              | 422; explicit accuracy confirmation required   | Rate limit + dedupe                                               | D1                              |
| Submission image staging  | PASS for JPEG/PNG/WebP                            | Invalid content/MIME/size rejected             | Count, rate, streamed bytes                                       | Private R2 + D1 expiry row      |
| Newsletter                | 202 enumeration-safe                              | Consent/email validation enforced              | Duplicate normalized; unsubscribed cannot be silently reactivated | D1                              |
| Favorites                 | Authenticated persistence + anonymous local state | Anonymous API returns 401 when called directly | Unique user/property key                                          | D1                              |

### Direct protected API checks

- Anonymous admin property read/write: rejected (`401`).
- Authenticated non-admin direct admin API access: rejected (`403`).
- Cross-origin protected admin write: rejected (`403`).
- Disabled private-media owner read: rejected (`404`).
- Role-revoked media owner delete: rejected (`403`).
- Current media-capable owner delete: accepted.
- Streamed body over the configured limit without a trustworthy `Content-Length`: rejected.
- Bare-email newsletter deletion: rejected (`405`).

### Database integrity

- Local SQLite/D1-compatible checks: `PRAGMA integrity_check = ok`; zero foreign-key violations.
- Stable catalogue property IDs are UUID-shaped and present as nine published D1 property rows.
- Live production overview: 22 application tables, 9 properties, 4 roles, 1 user, 0 user-role assignments, 0 media objects, and no live lead rows at inspection time.
- No secrets or arbitrary SQL were used for live inspection.

## 11. Detailed Open Bug Reports

### QA-001 — Public catalogue is disconnected from admin/D1 publishing

**Severity:** HIGH  
**Category:** Architecture / Data consistency / Admin CRUD  
**Page / Route:** Public property, project, agent, and blog routes; `/admin/*`  
**Device:** All  
**Browser:** All  
**Environment:** Local, production-like, Sites production  
**Preconditions:** An authorized admin changes or creates a D1 record.  
**Steps to Reproduce:** 1. Create/update a property through the admin API/form. 2. Publish it in D1. 3. Open `/properties` or its expected public slug.  
**Expected Result:** The same authoritative published record appears publicly.  
**Actual Result:** Public pages read `lib/data.ts`; D1/admin changes do not feed the public catalogue.  
**Screenshot / Evidence:** Source trace through public route helpers and server property service; README now documents the limitation.  
**Console Error:** None.  
**Network Error:** None; this is a split source-of-truth defect.  
**Possible Cause:** Public rendering was delivered from a typed seed catalogue before the D1 read adapter was connected.  
**Recommended Fix:** Introduce server repositories for published properties/projects/agents/posts, query D1 on public routes, retain typed fallback only for explicit development fixtures, and add publish-to-public integration/E2E tests.  
**Status:** OPEN — launch gate.

### QA-002 — Admin management is incomplete beyond basic property inventory

**Severity:** HIGH  
**Category:** Admin / Product completeness  
**Page / Route:** `/admin/properties`, `/admin/projects`, `/admin/agents`, `/admin/blog`, `/admin/users`, `/admin/settings`  
**Device:** Desktop and tablet  
**Browser:** All  
**Environment:** Source and local runtime  
**Preconditions:** Authorized admin account.  
**Steps to Reproduce:** 1. Visit each admin section. 2. Attempt create, edit, publish/unpublish, archive, assignment, and delete workflows.  
**Expected Result:** Complete, server-authorized CRUD/publishing flows for the specified business entities.  
**Actual Result:** Property creation/API support is partial; most other sections are read-only tables/views, and property editing/publish workflow is not a complete business UI.  
**Screenshot / Evidence:** Route and component inventory under `app/admin`; only property API mutation routes are implemented.  
**Console Error:** None.  
**Network Error:** Missing endpoints/workflows rather than failing requests.  
**Possible Cause:** Admin dashboard scaffolding preceded full operational workflows.  
**Recommended Fix:** Complete entity services, ownership/role policies, validated mutation routes, accessible forms, audit fields, archive semantics, and end-to-end CRUD tests before launch.  
**Status:** OPEN — launch gate.

### QA-003 — Demonstration content is presented with production trust signals

**Severity:** HIGH  
**Category:** Content / Trust / Legal risk  
**Page / Route:** Home, `/properties`, property details, `/projects`, `/agents`, testimonials  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Public visitor views the site.  
**Steps to Reproduce:** 1. Open the homepage/listings. 2. Inspect names, listing facts, photos, badges, and testimonials.  
**Expected Result:** “Verified” and testimonial claims refer to owner-approved, auditable real content, or fixtures are clearly marked as demonstrations.  
**Actual Result:** Seed/demo inventory and personas are displayed as real, including verification-style trust signals.  
**Screenshot / Evidence:** Homepage and listing screenshots under `output/playwright/full-qa`.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Realistic fixtures were used to complete visual/data states.  
**Recommended Fix:** Import owner-verified inventory and identities; remove unverifiable badges/claims and label all remaining fixtures “Demo” until verified.  
**Status:** OPEN — launch gate.

### QA-004 — No administrator role is assigned in production

**Severity:** HIGH  
**Category:** Authentication / Operations  
**Page / Route:** `/admin`, Sites runtime configuration  
**Device:** All  
**Browser:** All  
**Environment:** Sites production  
**Preconditions:** Current private deployment and live D1.  
**Steps to Reproduce:** 1. Inspect configured runtime keys. 2. Inspect live `user_roles`. 3. Sign in and request `/admin`.  
**Expected Result:** A verified owner has a persisted `SUPER_ADMIN`/`ADMIN` role and bootstrap secrets are removed after setup.  
**Actual Result:** `APNA_ADMIN_EMAILS` is absent and live `user_roles` contains zero rows; no current user can administer the platform.  
**Screenshot / Evidence:** Sites environment-variable inventory and read-only D1 table inspection on 14 August 2026.  
**Console Error:** None.  
**Network Error:** Admin guard correctly redirects/denies, but operations are unavailable.  
**Possible Cause:** Owner bootstrap was intentionally not guessed or exposed.  
**Recommended Fix:** Privately configure the verified owner email, sign in once, confirm `SUPER_ADMIN` persistence, remove the allowlist, then test role changes and recovery.  
**Status:** OPEN — launch gate requiring owner identity.

### QA-005 — Canonical domain and public production access are not configured

**Severity:** HIGH  
**Category:** Deployment / SEO / Operations  
**Page / Route:** `apnaislamabadhomes.com`, Sites access policy  
**Device:** All  
**Browser:** All  
**Environment:** Sites production  
**Preconditions:** Existing owner-only deployment.  
**Steps to Reproduce:** 1. List attached Sites custom domains. 2. Inspect access policy.  
**Expected Result:** Verified HTTPS custom domain points to the approved release and intended visitors can access it.  
**Actual Result:** No custom domain is attached; the current Sites URL is owner-only/custom access.  
**Screenshot / Evidence:** Sites returned an empty custom-domain list and one owner/no group in access policy.  
**Console Error:** None.  
**Network Error:** None for the private URL.  
**Possible Cause:** Public release correctly awaited owner approval and DNS control.  
**Recommended Fix:** Close content/admin blockers, attach the canonical domain, complete DNS/SSL validation, run production smoke tests, then explicitly approve public access.  
**Status:** OPEN — launch gate.

### QA-006 — Newsletter does not verify mailbox ownership

**Severity:** MEDIUM  
**Category:** Newsletter / Consent / Abuse  
**Page / Route:** Newsletter component; `/api/newsletter`  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Visitor can submit any syntactically valid email.  
**Steps to Reproduce:** 1. Enter an address the visitor does not control. 2. Explicitly check consent. 3. Submit.  
**Expected Result:** A signed, expiring confirmation is sent and status stays pending until mailbox confirmation.  
**Actual Result:** Explicit consent is recorded, but the address becomes active without double opt-in; no provider/token flow exists.  
**Screenshot / Evidence:** Newsletter API/service source and tests.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** No verified email-delivery provider was configured.  
**Recommended Fix:** Add pending status, cryptographically random hashed confirmation token, expiry, single-use confirmation endpoint, resend throttling, and unsubscribe token.  
**Status:** OPEN.

### QA-007 — R2 cleanup and quota enforcement are not scheduled/platform-wide

**Severity:** MEDIUM  
**Category:** Storage / Security / Operations  
**Page / Route:** Media and owner-submission upload APIs  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** Sites runtime  
**Preconditions:** Staged or managed uploads accumulate; no subsequent upload occurs.  
**Steps to Reproduce:** 1. Create uploads that later expire. 2. Stop all future uploads. 3. Wait beyond expiry.  
**Expected Result:** Scheduled lifecycle removes expired rows/objects and a global byte quota limits tenant storage.  
**Actual Result:** Cleanup runs opportunistically during later uploads; per-principal rate limits exist, but no scheduled sweep/R2 lifecycle/global byte quota is configured.  
**Screenshot / Evidence:** Media service source and formal security report.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Sites deployment has no application scheduler/lifecycle policy in this version.  
**Recommended Fix:** Add scheduled bounded sweeper, R2 lifecycle where supported, metrics/alerts, and a global storage byte budget.  
**Status:** PARTIALLY MITIGATED.

### QA-008 — Six development/toolchain dependency advisories remain

**Severity:** MEDIUM  
**Category:** Supply chain  
**Page / Route:** Build/development toolchain  
**Device:** N/A  
**Browser:** N/A  
**Environment:** Developer/build environment  
**Preconditions:** Run the full dependency audit.  
**Steps to Reproduce:** 1. Install the lockfile. 2. Run the complete npm audit.  
**Expected Result:** No known actionable vulnerabilities.  
**Actual Result:** 2 high advisories through `vinext -> image-size` and 4 moderate advisories through legacy `drizzle-kit/@esbuild-kit/esbuild`. Production-only audit is clean. Npm proposes incompatible/breaking downgrades.  
**Screenshot / Evidence:** Final npm audit JSON/result.  
**Console Error:** Audit exits non-zero for full dependency graph.  
**Network Error:** None.  
**Possible Cause:** Upstream toolchain dependencies have not incorporated fixed transitive versions.  
**Recommended Fix:** Track upstream releases, prevent untrusted ICNS/JXL/HEIF parsing, keep dev servers non-public, and upgrade after compatibility validation; do not use `--force` downgrade.  
**Status:** OPEN / accepted toolchain risk; production dependency audit PASS.

### QA-009 — Image delivery and social preview asset need optimization

**Severity:** MEDIUM  
**Category:** Performance / Images / SEO  
**Page / Route:** Home, listings, property detail, `public/og.png`  
**Device:** Mobile and desktop  
**Browser:** All  
**Environment:** Local production and hosted production  
**Preconditions:** Cold-cache navigation.  
**Steps to Reproduce:** 1. Load the three principal page types. 2. Inspect image requests/dimensions/encoding. 3. Inspect OG asset dimensions and metadata.  
**Expected Result:** Correct responsive variants, modern formats, bounded payloads, and an actual 1200×630 social image matching metadata.  
**Actual Result:** Several remote images use unoptimized delivery; the OG PNG is about 1.88 MB and approximately 1731×909 while metadata declares 1200×630. Final Lighthouse still estimates 629 KiB, 525 KiB, and 331 KiB of image savings on home, listings, and detail respectively.  
**Screenshot / Evidence:** Source inspection, network review, and final production lab reports in `output/lighthouse`.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** External photography and a large source OG artwork were used without a final asset pipeline.  
**Recommended Fix:** Produce a compressed 1200×630 OG asset, configure safe image optimization/width sets, confirm `sizes`, and self-host or CDN-cache licensed images.  
**Status:** OPEN.

### QA-010 — Real SIWC session/RBAC acceptance is incomplete

**Severity:** MEDIUM  
**Category:** Authentication / Authorization / Test gap  
**Page / Route:** `/account`, `/favorites`, `/admin`, SIWC sign-in/sign-out/callback  
**Device:** Desktop and mobile  
**Browser:** Chrome  
**Environment:** Sites production  
**Preconditions:** Verified owner plus test identities for each role.  
**Steps to Reproduce:** 1. Sign in as each role. 2. Exercise own/cross-owner reads and writes. 3. Sign out. 4. Test expiry/revocation/re-login.  
**Expected Result:** Identity lifecycle and every role matrix row behave according to policy.  
**Actual Result:** Source, local forged-header tests, anonymous redirects, and focused runtime service checks pass; real multi-identity owner acceptance was unavailable.  
**Screenshot / Evidence:** Protected route/API results and security tests.  
**Console Error:** None.  
**Network Error:** Expected 401/403 responses were observed.  
**Possible Cause:** QA was not authorized to invent owner/admin identities or bootstrap production roles.  
**Recommended Fix:** Execute the documented owner acceptance matrix after QA-004, including logout, expiry, disabled account, role revocation, and cross-agent ownership checks.  
**Status:** TESTING REQUIRED.

### QA-011 — Framework-generated preload warnings remain in development engines

**Severity:** LOW  
**Category:** Console / Framework compatibility  
**Page / Route:** Property detail  
**Device:** Desktop  
**Browser:** Chrome/WebKit  
**Environment:** Vinext development runtime  
**Preconditions:** Open a property detail with developer console enabled.  
**Steps to Reproduce:** 1. Navigate to a property page. 2. Read warnings.  
**Expected Result:** No unexplained warning.  
**Actual Result:** Edge/React reports a transient framework-generated preload with an invalid `as` value; WebKit reports three unused preloads for the two fonts and logo. Application-authored final DOM/SSR preloads are valid, and every warned resource returns 200 with the correct MIME type.  
**Screenshot / Evidence:** Edge and WebKit Playwright console captures.  
**Console Error:** `<link rel=preload> must have a valid as value`; WebKit unused-preload warnings.  
**Network Error:** None.  
**Possible Cause:** Vinext/React development streaming behavior.  
**Recommended Fix:** Recheck after each Vinext update and on hosted production; upstream minimal reproduction if it persists in production.  
**Status:** OPEN LOW / framework issue.

### QA-012 — Vercel/PostgreSQL production parity is not implemented

**Severity:** MEDIUM if Vercel remains contractual; otherwise N/A  
**Category:** Deployment architecture  
**Page / Route:** Whole application  
**Device:** N/A  
**Browser:** N/A  
**Environment:** Vercel  
**Preconditions:** Attempt to apply the original Vercel/PostgreSQL checklist to this Sites branch.  
**Steps to Reproduce:** 1. Inspect hosting config/adapters. 2. Attempt a Vercel release without a porting phase.  
**Expected Result:** Vercel-compatible database/media/auth adapters and verified preview/production builds if Vercel is required.  
**Actual Result:** This branch intentionally targets Sites, D1, R2, and SIWC; README explicitly disclaims Vercel parity.  
**Screenshot / Evidence:** `.openai/hosting.json`, server runtime adapters, README.  
**Console Error:** N/A.  
**Network Error:** N/A.  
**Possible Cause:** Sites was the selected implementation/hosting workflow.  
**Recommended Fix:** Confirm the production target. If Vercel is mandatory, plan a separate PostgreSQL/Prisma/media/auth adapter phase and repeat the complete QA suite.  
**Status:** OPEN REQUIREMENT DECISION; not a Sites runtime defect.

## 12. Detailed Resolved Bug Reports

The following defects were fixed during this assessment and regression-tested. Each record retains its original severity.

### QA-101 — Disabled users could read their private media

**Severity:** MEDIUM  
**Category:** Security / Broken access control  
**Page / Route:** `GET /api/media/[id]`  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** Local D1/R2 runtime  
**Preconditions:** Authenticated user owns private media, then account is disabled.  
**Steps to Reproduce:** Request the private media after disabling the owner.  
**Expected Result:** Access denied without disclosing the private object.  
**Actual Result Before Fix:** Identity ownership alone retained read access.  
**Screenshot / Evidence:** Formal security finding; focused runtime regression now returns 404.  
**Console Error:** None.  
**Network Error:** Before fix: unintended success; after fix: controlled 404.  
**Possible Cause:** Owner check did not re-evaluate active account state.  
**Recommended Fix / Applied Fix:** Require an active current user before private-media authorization.  
**Status:** FIXED and regression-tested.

### QA-102 — Role-revoked owners could still delete managed media

**Severity:** LOW  
**Category:** Security / Authorization  
**Page / Route:** `DELETE /api/media/[id]`  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** Local D1/R2 runtime  
**Preconditions:** User uploads media while AGENT/EDITOR, then role is removed.  
**Steps to Reproduce:** Delete the media after role revocation.  
**Expected Result:** Current role policy is enforced.  
**Actual Result Before Fix:** Historical ownership was sufficient.  
**Screenshot / Evidence:** Runtime regression: revoked owner 403; current AGENT owner 200.  
**Console Error:** None.  
**Network Error:** Correct 403 after fix.  
**Possible Cause:** Delete path checked ownership/admin only.  
**Recommended Fix / Applied Fix:** Re-evaluate the current media-capable role before owner/admin deletion.  
**Status:** FIXED.

### QA-103 — Request size limits trusted missing/forged Content-Length

**Severity:** MEDIUM  
**Category:** Security / Availability  
**Page / Route:** JSON and multipart write APIs  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** Server runtime  
**Preconditions:** Client streams a body without an accurate `Content-Length`.  
**Steps to Reproduce:** Send a body larger than the route limit using a bounded stream and omit/misstate the header.  
**Expected Result:** Server stops reading and rejects the request.  
**Actual Result Before Fix:** Header-only checks could be bypassed.  
**Screenshot / Evidence:** Security test uses deterministic oversized `ReadableStream`.  
**Console Error:** None.  
**Network Error:** Controlled payload-too-large response after fix.  
**Possible Cause:** Size enforcement occurred before, not during, body consumption.  
**Recommended Fix / Applied Fix:** Count actual streamed bytes for JSON and multipart bodies and abort above the limit.  
**Status:** FIXED.

### QA-104 — Claimed staged uploads could outlive retention indefinitely

**Severity:** MEDIUM  
**Category:** Security / Storage lifecycle  
**Page / Route:** Owner submission media staging  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** D1/R2  
**Preconditions:** An upload becomes claimed and passes its expiry.  
**Steps to Reproduce:** Leave claimed/unclaimed expired rows and trigger cleanup.  
**Expected Result:** Both classes are eligible for bounded retention cleanup.  
**Actual Result Before Fix:** Claimed rows bypassed cleanup.  
**Screenshot / Evidence:** Media service regression coverage.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Cleanup query filtered only unclaimed rows.  
**Recommended Fix / Applied Fix:** Clean expired claimed and unclaimed rows; retain a bounded 24-hour deadline. Scheduled cleanup remains QA-007.  
**Status:** FIXED with residual operational hardening.

### QA-105 — Managed uploads had no per-principal quota and defaulted public

**Severity:** MEDIUM  
**Category:** Security / Media  
**Page / Route:** `POST /api/media`  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** Server runtime  
**Preconditions:** Authenticated media-capable user.  
**Steps to Reproduce:** Repeatedly submit managed uploads without specifying visibility.  
**Expected Result:** Conservative private default and bounded request rate.  
**Actual Result Before Fix:** No principal quota; permissive default exposure risk.  
**Screenshot / Evidence:** Security regression: default `PRIVATE` returns 201; 30/hour principal limiter added.  
**Console Error:** None.  
**Network Error:** Controlled rate-limit response above threshold.  
**Possible Cause:** Managed upload path assumed trusted staff behavior.  
**Recommended Fix / Applied Fix:** Default private and rate-limit each authenticated principal.  
**Status:** FIXED; global byte quota remains QA-007.

### QA-106 — Expired rate-limit rows were never reclaimed

**Severity:** LOW  
**Category:** Security / Database maintenance  
**Page / Route:** All rate-limited write APIs  
**Device:** N/A  
**Browser:** Direct API  
**Environment:** D1  
**Preconditions:** Many unique rate keys expire.  
**Steps to Reproduce:** Insert an expired key, trigger a later rate-limit check, inspect the row.  
**Expected Result:** Expired rows are reclaimed in bounded work.  
**Actual Result Before Fix:** Table growth was unbounded.  
**Screenshot / Evidence:** Runtime test confirmed expired row removal.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Rate limiter updated keys but had no cleanup.  
**Recommended Fix / Applied Fix:** Add bounded expiry cleanup during rate-limit operations.  
**Status:** FIXED.

### QA-107 — Newsletter state could be manipulated with only an email address

**Severity:** LOW  
**Category:** Security / Consent  
**Page / Route:** `/api/newsletter`  
**Device:** All  
**Browser:** All/direct API  
**Environment:** All  
**Preconditions:** Attacker knows a subscriber address.  
**Steps to Reproduce:** Send bare-email deletion or resubscribe an unsubscribed address.  
**Expected Result:** Enumeration-safe response; no unauthenticated opt-out/reactivation state change.  
**Actual Result Before Fix:** Email alone could drive state changes.  
**Screenshot / Evidence:** Regression tests; DELETE now 405; repeated POST returns generic 202 and never reactivates UNSUBSCRIBED.  
**Console Error:** None.  
**Network Error:** Controlled 405/202.  
**Possible Cause:** Convenience endpoint lacked proof-of-control token.  
**Recommended Fix / Applied Fix:** Remove bare-email deletion, require explicit consent, prevent silent reactivation, and make responses enumeration-safe.  
**Status:** FIXED for state integrity; double opt-in remains QA-006.

### QA-108 — Anonymous property cards generated favorites API errors

**Severity:** MEDIUM  
**Category:** Frontend / Network / Favorites  
**Page / Route:** Home and property listings  
**Device:** All  
**Browser:** Chrome  
**Environment:** Local runtime  
**Preconditions:** Anonymous visitor.  
**Steps to Reproduce:** Open a page containing property cards and inspect network/console.  
**Expected Result:** Anonymous favorites use local state without protected API traffic.  
**Actual Result Before Fix:** Cards requested `/api/favorites` and produced avoidable 401s.  
**Screenshot / Evidence:** Final network capture contains no anonymous favorites request.  
**Console Error:** Before fix: failed protected request noise.  
**Network Error:** Before fix: 401; after fix: no request.  
**Possible Cause:** Favorite component hydrated server state unconditionally.  
**Recommended Fix / Applied Fix:** Keep anonymous state local and persist to API only after authenticated user action.  
**Status:** FIXED.

### QA-109 — Multiple nested main landmarks harmed document structure

**Severity:** MEDIUM  
**Category:** Accessibility / Semantics  
**Page / Route:** Several public list/detail/legal pages  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Root layout plus page components rendered together.  
**Steps to Reproduce:** Count visible `<main>` elements.  
**Expected Result:** One main landmark per document.  
**Actual Result Before Fix:** Nested page components added extra main landmarks.  
**Screenshot / Evidence:** Final 55-case matrix reports exactly one main everywhere tested.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Shared root and route components both owned the main landmark.  
**Recommended Fix / Applied Fix:** Keep the single root main and use neutral containers inside routes.  
**Status:** FIXED.

### QA-110 — Gallery modal did not provide complete keyboard/modal semantics

**Severity:** MEDIUM  
**Category:** Accessibility / Gallery  
**Page / Route:** Property detail gallery  
**Device:** Desktop and mobile  
**Browser:** Chrome  
**Environment:** Local runtime  
**Preconditions:** Open fullscreen gallery by keyboard or pointer.  
**Steps to Reproduce:** Tab, move slides, press arrows/Escape, and inspect focus restoration.  
**Expected Result:** Modal focus trap, inert background, keyboard controls, stable control focus, opener restoration.  
**Actual Result Before Fix:** Focus/modal behavior was incomplete.  
**Screenshot / Evidence:** Browser regression: `:modal` true, Close initially focused, counter 1/3→2/3, Escape restores exact opener.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Custom fullscreen state lacked native dialog lifecycle.  
**Recommended Fix / Applied Fix:** Use `showModal`, explicit keyboard controls/trap, inert background, and stored opener restoration.  
**Status:** FIXED.

### QA-111 — Mobile menu lacked full modal focus/background handling

**Severity:** MEDIUM  
**Category:** Accessibility / Mobile navigation  
**Page / Route:** Site header  
**Device:** Mobile widths  
**Browser:** Chrome, Firefox, WebKit  
**Environment:** Local runtime  
**Preconditions:** Open hamburger menu.  
**Steps to Reproduce:** Tab through, inspect background, press Escape, inspect focus.  
**Expected Result:** Modal dialog, focus trap, inert main/footer, Escape close, trigger restoration.  
**Actual Result Before Fix:** Background/focus lifecycle was incomplete.  
**Screenshot / Evidence:** Browser checks show `aria-modal=true`, main/footer inert, first link focused, and trigger restored.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Drawer visual state was not a complete dialog state machine.  
**Recommended Fix / Applied Fix:** Implement modal semantics, focus loop, inert lifecycle, Escape, and restoration.  
**Status:** FIXED.

### QA-112 — Contact errors lacked reliable field/error associations

**Severity:** MEDIUM  
**Category:** Accessibility / Forms  
**Page / Route:** `/contact`  
**Device:** All  
**Browser:** Chrome  
**Environment:** Local runtime  
**Preconditions:** Submit invalid values.  
**Steps to Reproduce:** Inspect invalid inputs with accessibility APIs.  
**Expected Result:** `aria-invalid` and `aria-describedby` point to existing error nodes.  
**Actual Result Before Fix:** Some associations were absent/inconsistent.  
**Screenshot / Evidence:** Final browser check found a matching description node for every invalid control.  
**Console Error:** None.  
**Network Error:** Expected 422 for bypassed invalid server requests.  
**Possible Cause:** Visual error text was not consistently wired to inputs.  
**Recommended Fix / Applied Fix:** Generate stable error IDs and set both accessibility attributes.  
**Status:** FIXED.

### QA-113 — Contact property codes did not persist the canonical property foreign key

**Severity:** MEDIUM  
**Category:** Backend / Data integrity  
**Page / Route:** Property contact/inquiry submission  
**Device:** All  
**Browser:** All/direct API  
**Environment:** D1-compatible integration test  
**Preconditions:** Form submits public code such as `AIH-...` instead of UUID.  
**Steps to Reproduce:** Submit contact payload with public property code and inspect stored `property_id`.  
**Expected Result:** Code resolves to the canonical D1 UUID and preserves the relationship.  
**Actual Result Before Fix:** Contact could store `null` association.  
**Screenshot / Evidence:** SQLite-backed service regression proves both code and UUID resolve to the same ID.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Contact service only accepted UUID-shaped IDs.  
**Recommended Fix / Applied Fix:** Resolve public code/slug aliases through property lookup before persistence.  
**Status:** FIXED.

### QA-114 — Search omitted area controls and did not explain inverted ranges

**Severity:** MEDIUM  
**Category:** Search / UX  
**Page / Route:** `/buy`, `/rent`, `/properties`  
**Device:** All  
**Browser:** Chrome  
**Environment:** Local runtime  
**Preconditions:** Visitor needs area filtering or enters min greater than max.  
**Steps to Reproduce:** Use minimum/maximum area and unit; repeat with inverted price/area ranges.  
**Expected Result:** Area filters affect results and invalid ranges produce clear guidance.  
**Actual Result Before Fix:** Area inputs were absent; inverted ranges only yielded confusing results.  
**Screenshot / Evidence:** Search tests plus browser alert verification.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Domain search supported only the first filter subset.  
**Recommended Fix / Applied Fix:** Add min/max area + unit query keys, server filtering, URL-preserving form fields, and range alerts.  
**Status:** FIXED.

### QA-115 — Fractional page numbers were not normalized to an integer

**Severity:** LOW  
**Category:** Pagination / URL validation  
**Page / Route:** Listing routes  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** URL contains `page=1.9`.  
**Steps to Reproduce:** Navigate to a listing with a fractional page.  
**Expected Result:** Page value is normalized to a valid positive integer.  
**Actual Result Before Fix:** Fractional value could flow into pagination math.  
**Screenshot / Evidence:** Browser now shows page 1 of 2; unit test covers truncation.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Numeric parsing lacked integer normalization.  
**Recommended Fix / Applied Fix:** Truncate and clamp to minimum page 1.  
**Status:** FIXED.

### QA-116 — Pakistani price formatting rounded PKR 1.75 Crore to 1.8 Crore

**Severity:** MEDIUM  
**Category:** Data display / Price  
**Page / Route:** Property cards/details  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Price equals PKR 17,500,000.  
**Steps to Reproduce:** Render the shared price formatter.  
**Expected Result:** `PKR 1.75 Crore`.  
**Actual Result Before Fix:** `PKR 1.8 Crore`.  
**Screenshot / Evidence:** Formatter regression test.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Fixed one-decimal rounding discarded meaningful precision.  
**Recommended Fix / Applied Fix:** Preserve up to two meaningful decimals while trimming unnecessary zeros.  
**Status:** FIXED.

### QA-117 — Location guide generated a non-matching lowercase property type

**Severity:** MEDIUM  
**Category:** Internal links / Search  
**Page / Route:** `/islamabad/dha-islamabad` → `/properties`  
**Device:** All  
**Browser:** Chrome  
**Environment:** Local runtime  
**Preconditions:** Click a location/property-type comparison link.  
**Steps to Reproduce:** Click the DHA “Villa” link.  
**Expected Result:** Query uses the domain enum and returns matching villas.  
**Actual Result Before Fix:** Lowercase/mismatched value did not match the uppercase enum.  
**Screenshot / Evidence:** Final href is `/properties?location=DHA%20Islamabad&type=VILLA`.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Display label was used directly as a query enum.  
**Recommended Fix / Applied Fix:** Generate URLs from canonical type constants.  
**Status:** FIXED.

### QA-118 — Singular bedroom/bathroom labels were grammatically incorrect

**Severity:** LOW  
**Category:** Content / Card consistency  
**Page / Route:** Property cards/details  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Property has exactly one bedroom or bathroom.  
**Steps to Reproduce:** Render the fact label.  
**Expected Result:** `1 bed`, `1 bath`.  
**Actual Result Before Fix:** Plural label could be used.  
**Screenshot / Evidence:** Shared-card source and tests.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Static label.  
**Recommended Fix / Applied Fix:** Use quantity-aware labels.  
**Status:** FIXED.

### QA-119 — Islamabad directory root was missing from the sitemap

**Severity:** MEDIUM  
**Category:** SEO / Sitemap  
**Page / Route:** `/sitemap.xml`, `/islamabad`  
**Device:** N/A  
**Browser:** All crawlers  
**Environment:** All  
**Preconditions:** Generate sitemap.  
**Steps to Reproduce:** Search generated URLs for `/islamabad`.  
**Expected Result:** Public directory and all published guides are present once.  
**Actual Result Before Fix:** Guides were included but the directory root was omitted.  
**Screenshot / Evidence:** Final sitemap crawl.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Static route array omitted the directory index.  
**Recommended Fix / Applied Fix:** Add the root to sitemap generation.  
**Status:** FIXED.

### QA-120 — Missing `/favicon.ico` generated a browser 404

**Severity:** LOW  
**Category:** Network / Metadata  
**Page / Route:** `/favicon.ico`  
**Device:** All  
**Browser:** Chrome  
**Environment:** Vinext runtime  
**Preconditions:** Browser performs legacy favicon probe before streamed metadata.  
**Steps to Reproduce:** Cold-load a page and inspect network/console.  
**Expected Result:** Valid icon response and no 404.  
**Actual Result Before Fix:** One favicon 404.  
**Screenshot / Evidence:** Final home console: zero errors/warnings; route appears in build manifest.  
**Console Error:** Before fix: failed resource 404.  
**Network Error:** Before fix: 404; after fix: redirect to the supplied SVG logo.  
**Possible Cause:** Icon metadata arrived after the legacy probe.  
**Recommended Fix / Applied Fix:** Add an explicit favicon route that redirects to the owner-supplied logo asset.  
**Status:** FIXED.

### QA-121 — Broken listing images did not retain a stable accessible fallback

**Severity:** MEDIUM  
**Category:** Images / Accessibility / Layout stability  
**Page / Route:** Property cards  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** External image fails to load.  
**Steps to Reproduce:** Force property image error.  
**Expected Result:** Stable aspect ratio and named fallback.  
**Actual Result Before Fix:** Card could show a broken/unstable image state.  
**Screenshot / Evidence:** Component regression and visual check show `Photo unavailable`.  
**Console Error:** Controlled image failure only.  
**Network Error:** External image may fail; UI remains stable.  
**Possible Cause:** Failure state was not encapsulated in the shared image component.  
**Recommended Fix / Applied Fix:** Use a shared load/error state with fixed ratio and accessible fallback text.  
**Status:** FIXED.

### QA-122 — Property submission accuracy confirmation defaulted to accepted

**Severity:** MEDIUM  
**Category:** Form validation / Consent  
**Page / Route:** `/list-your-property`, `/api/property-submissions`  
**Device:** All  
**Browser:** All/direct API  
**Environment:** All  
**Preconditions:** Request omits the accuracy confirmation.  
**Steps to Reproduce:** Bypass the UI and submit an otherwise valid payload without `accuracyConfirmed=true`.  
**Expected Result:** Backend rejects the request.  
**Actual Result Before Fix:** Schema defaulted the confirmation to true.  
**Screenshot / Evidence:** Validation regression test now rejects missing confirmation.  
**Console Error:** None.  
**Network Error:** Controlled 422 after fix.  
**Possible Cause:** A convenience default undermined explicit acknowledgement.  
**Recommended Fix / Applied Fix:** Require literal true with no permissive default.  
**Status:** FIXED.

### QA-123 — Homepage agent listing totals were hard-coded

**Severity:** LOW  
**Category:** Data consistency / Content  
**Page / Route:** Homepage agents section  
**Device:** All  
**Browser:** All  
**Environment:** All  
**Preconditions:** Catalogue association count changes.  
**Steps to Reproduce:** Compare displayed counts with agent-associated properties.  
**Expected Result:** Totals derive from the same catalogue.  
**Actual Result Before Fix:** Static counts could drift.  
**Screenshot / Evidence:** Home section now derives counts from property relationships.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Initial presentational copy used manual totals.  
**Recommended Fix / Applied Fix:** Calculate from shared data.  
**Status:** FIXED.

### QA-124 — Description lists used invalid grouping around visual icons

**Severity:** MEDIUM  
**Category:** Accessibility / Semantics  
**Page / Route:** Property detail, property cards, contact office details, agent profile  
**Device:** Mobile and desktop  
**Browser:** Lighthouse/Chrome  
**Environment:** Local production runtime  
**Preconditions:** Render facts that use `<dl>`.  
**Steps to Reproduce:** Run the Lighthouse definition-list audit or inspect direct children/group contents.  
**Expected Result:** Each grouped description-list child contains only valid `dt`/`dd` pairs; decorative icons are nested within those elements.  
**Actual Result Before Fix:** Decorative SVG/wrapper siblings made the description-list structure invalid and failed WCAG 1.3.1.  
**Screenshot / Evidence:** Original property Lighthouse accessibility score 92; final score 100. At 320 px all tested lists report matching valid term/value groups and no overflow.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Visual card composition was placed directly inside semantic grouping containers.  
**Recommended Fix / Applied Fix:** Move icons inside terms/definitions, keep direct grouped `dt`/`dd` pairs, and visually regression-test long values.  
**Status:** FIXED.

### QA-125 — Dynamic metadata was streamed after the closing head tag

**Severity:** HIGH  
**Category:** SEO / Framework rendering  
**Page / Route:** Dynamic property/project/agent/blog/location details  
**Device:** N/A  
**Browser:** Lighthouse/crawler HTML  
**Environment:** Local production runtime  
**Preconditions:** Request a dynamic detail route as a normal browser user agent.  
**Steps to Reproduce:** 1. Fetch a property HTML document. 2. Locate its route-specific meta description and `</head>`. 3. Run Lighthouse SEO twice.  
**Expected Result:** Route-specific title/description/canonical/social metadata appears in the initial document head for all consumers.  
**Actual Result Before Fix:** Correct metadata text appeared later in a hidden body fragment; repeated Lighthouse audits scored property SEO 92 and failed meta-description detection.  
**Screenshot / Evidence:** Final check places the meta description at byte/index 3,200 and closes head at 10,564; property SEO now scores 100.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Vinext/React streamed metadata for non-bot user agents.  
**Recommended Fix / Applied Fix:** Configure blocking initial-head metadata for all user agents through `htmlLimitedBots: /.*/`; metadata lookup is local/static and inexpensive.  
**Status:** FIXED and checked on the production build.

### QA-126 — Full-card aria-labels did not contain the cards’ visible text

**Severity:** LOW  
**Category:** Accessibility / Accessible names  
**Page / Route:** Homepage and project/agent/blog directories  
**Device:** All  
**Browser:** Lighthouse/Chrome  
**Environment:** Local production runtime  
**Preconditions:** A whole project, agent, or article card is one link.  
**Steps to Reproduce:** Run the label-content-name audit and compare each explicit `aria-label` with visible card text.  
**Expected Result:** Accessible name contains the visible label content.  
**Actual Result Before Fix:** Short labels such as “View The Terraces Margalla” overrode a much larger visible card label; experimental WCAG 2.5.3 audit failed.  
**Screenshot / Evidence:** Final home audit marks mismatch not applicable; Playwright accessibility snapshots include the visible name/content.  
**Console Error:** None.  
**Network Error:** None.  
**Possible Cause:** Concise explicit labels unintentionally replaced naturally derived link names.  
**Recommended Fix / Applied Fix:** Remove the overriding `aria-label` from full-card links so their accessible names derive from their visible contents.  
**Status:** FIXED.

## 13. Security Assessment

The formal scan originally identified seven findings: disabled-account private media access, role-revoked media deletion, newsletter state manipulation, streamed body-limit bypass, claimed-upload retention bypass, unbounded managed uploads, and unreclaimed rate-limit rows. The first six code-level weaknesses were fixed; cleanup scheduling/global quota remains an operational residual under QA-007. Focused security tests pass and runtime checks verified the corrected 404/403/200 behavior.

Additional defensive observations:

- Server APIs use explicit field mapping, Zod validation, prepared statements, safe error envelopes, rate limiting, honeypots/dedupe, and server-side role checks.
- Anonymous/protected route boundaries return redirects/401/403 rather than sensitive content.
- Private environment values are not exposed as `NEXT_PUBLIC_*`; no real credential is committed.
- Production dependency graph has zero audit findings; toolchain findings are documented in QA-008.
- A real four-role owner/session matrix is still required (QA-010).

## 14. Accessibility Assessment

Passed checks include one main landmark, one page H1, logical headings on sampled routes, associated labels/errors, accessible button/link names, visible focus styling, keyboard navigation, modal focus traps, Escape behavior, opener restoration, background inerting, fallback alt/text states, and responsive touch targets. No automated result replaces a screen-reader user test; VoiceOver/NVDA acceptance remains recommended before public launch.

## 15. SEO Assessment

Passed:

- Unique dynamic titles/descriptions for core directory/detail pages.
- Canonical URLs derive from the configured business domain.
- Open Graph/X metadata, Organization, BreadcrumbList, and Article JSON-LD are emitted where applicable.
- JSON-LD parsed without syntax failure in the crawl.
- Sitemap contains public routes and excludes admin, account, favorites, APIs, drafts, and private pages.
- Robots allows intended public content and disallows admin/API/account/favorites/auth callback paths.
- Invalid dynamic slugs return 404.

Open:

- Canonical domain is not attached or publicly verified (QA-005).
- Demo trust content must be replaced (QA-003).
- OG image dimensions/weight should match metadata (QA-009).

## 16. Performance Assessment

Final Lighthouse mobile lab results against the exact production build:

| Page            | Performance | Accessibility | Best Practices | SEO |     FCP |     LCP | CLS |    TBT |
| --------------- | ----------: | ------------: | -------------: | --: | ------: | ------: | --: | -----: |
| Home            |          54 |           100 |             77 | 100 | 3.483 s | 8.991 s |   0 | 542 ms |
| Properties      |          59 |           100 |            100 | 100 | 3.542 s | 7.407 s |   0 | 379 ms |
| Property detail |          59 |           100 |            100 | 100 | 3.515 s | 5.873 s |   0 | 452 ms |

Compared with the first run, LCP improved from 12.450→8.991 seconds on home, 8.562→7.407 seconds on listings, and 7.493→5.873 seconds on detail. CLS remained zero. Image tuning reduced estimated remaining savings to 629 KiB, 525 KiB, and 331 KiB respectively.

The performance score is still below a comfortable launch target, principally because of large external imagery and mobile LCP. Home Best Practices 77 is solely the Chrome third-party-cookie/Issues audit caused by the Wikimedia hero host; the resource itself returns successfully. Every run warned that the test CPU was slower than Lighthouse calibration, so the exact score has lab variance. Treat the measured LCP/weight as a prioritization signal, then validate on the deployed CDN and collect real-user data.

**Field limitation:** INP is a real-user field metric and cannot be established by a short lab run; TBT is reported as the lab interaction proxy. No CrUX/RUM dataset was available.

## 17. Evidence Index

- Browser screenshots and snapshots: `output/playwright/full-qa/.playwright-cli/`
- Production lab reports: `output/lighthouse/`
- Formal security report: `C:\Users\hp\AppData\Local\Temp\codex-security-scans-o9X4o0\Apna-Islamabad-home-website-2\2c29b1a63058dff300f861c66aec6a25d0400e7c_20260814T112030Z_mo179vwk\report.md`
- Automated regression suites: `tests/`
- Architecture/operations: `README.md`, `SECURITY.md`, `.env.example`, `.openai/hosting.json`

## 18. Testing Completed

- Project/dependency/route/schema/API/auth/environment architecture inspection.
- Install, lint, strict TypeScript, tests, production build, audits.
- All public routes, representative valid/invalid dynamic routes, 404, loading and empty states.
- Header, footer, owner-approved logo treatment, mobile menu, homepage order, contact details/map.
- Search combinations, numeric sorting, filter URL state, pagination boundaries, history navigation.
- Property card/detail/gallery, conversion URLs, inquiry association, favorites anonymous/auth boundaries.
- Contact, inquiry, submission, image staging, newsletter, and negative server validation.
- Protected API and role-policy source/runtime checks without destructive production mutation.
- D1 integrity/local regression and read-only live production schema/count inspection.
- Required viewport matrix, Chrome/Edge/Firefox/WebKit, keyboard/modal/accessibility checks.
- Metadata, sitemap, robots, structured data, internal link/status, network and console review.
- Formal security scan, remediation, focused security regression, dependency audit.
- Production performance lab audit and private Sites redeployment.

## 19. Testing Still Required

1. Owner-verified SIWC login/logout/expiry/recovery and full SUPER_ADMIN/ADMIN/AGENT/EDITOR matrix.
2. End-to-end admin create/edit/publish reflected publicly after QA-001/QA-002 implementation.
3. Real owner inventory/content acceptance and trust-claim substantiation.
4. Physical Android and iPhone dialer/WhatsApp/keyboard testing.
5. Screen-reader acceptance with NVDA and VoiceOver.
6. Email delivery, double opt-in, bounce, unsubscribe, and provider-failure testing.
7. Scheduled R2 cleanup, storage quota, alerting, restore/backup and disaster-recovery drill.
8. Custom-domain DNS/SSL/canonical/indexability smoke after attachment.
9. Load/concurrency/endurance testing with agreed traffic and data-retention targets.
10. Vercel/PostgreSQL QA only if that becomes the selected production target.

## 20. Final Production Checklist

Legend: `[x]` pass, `[~]` partial/owner acceptance needed, `[ ]` fail/not implemented, `[N/A]` superseded or different selected target.

- [x] Production build succeeds
- [x] Lint succeeds
- [x] TypeScript succeeds
- [x] Automated tests succeed
- [x] All implemented public routes work
- [x] Header works
- [x] Footer works
- [N/A] Older white-footer-logo/navy-footer rule — superseded by owner-approved white footer + supplied transparent colored logo
- [x] Property search works
- [x] Filters work
- [x] Sorting works
- [x] Pagination works
- [x] Property details are internally consistent within the public catalogue
- [x] Gallery works for available fixture image counts
- [x] WhatsApp URL is correct and encoded
- [~] Physical Android/iPhone WhatsApp handoff
- [x] Phone/email links are correct
- [x] Inquiry form validates, dedupes, and persists canonical property ID
- [x] Contact form validates and persists
- [~] Newsletter validates/records consent; double opt-in missing
- [~] SIWC anonymous boundaries work; real owner lifecycle acceptance pending
- [x] Server-side authorization controls tested at source/API/service level
- [ ] Publicly reflected property CRUD
- [ ] Project CRUD
- [ ] Agent management CRUD
- [~] Inquiry management view exists; complete operational workflow acceptance pending
- [~] Image upload validation/private staging works; scheduled lifecycle/global quota pending
- [x] Internal-link crawl has no broken or placeholder public CTAs
- [~] No unexplained application console errors; one low framework development preload warning remains
- [x] No significant unexpected network errors on the final public smoke
- [x] Mobile layouts work at required emulated widths
- [x] Tablet portrait/landscape widths work
- [x] Desktop layouts work through 1920px
- [x] WebKit/Safari engine smoke works
- [x] Chrome works
- [x] Firefox works
- [x] Edge works
- [x] SEO metadata/JSON-LD works in source and local crawl
- [x] Sitemap works
- [x] Robots configuration works
- [x] Accessibility reviewed and core defects fixed
- [x] Security reviewed and code-level findings regression-tested
- [x] Performance reviewed in production lab conditions
- [~] Public environment variables verified; production admin bootstrap missing
- [N/A] Vercel Preview — Sites is the selected target
- [N/A] Vercel Production — Sites is the selected target
- [x] Private Sites production deployment
- [ ] Custom production domain
- [~] HTTPS works on Sites URL; custom-domain HTTPS pending
- [ ] Production access approved for the public

## 21. Release Sequence

1. Close QA-001 and QA-002 with integration/E2E coverage.
2. Replace/verify all production content and trust signals (QA-003).
3. Configure owner admin, complete SIWC/RBAC acceptance, then remove bootstrap allowlist (QA-004/QA-010).
4. Implement newsletter confirmation and scheduled storage lifecycle/quota (QA-006/QA-007).
5. Optimize imagery and upgrade toolchain when compatible (QA-008/QA-009).
6. Run owner content, physical mobile, assistive technology, load, backup/restore, and operational acceptance.
7. Attach the custom domain, validate DNS/SSL/canonicals, perform final smoke, and explicitly approve public access.
