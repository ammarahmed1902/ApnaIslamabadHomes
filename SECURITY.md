# Security policy

## Reporting a vulnerability

Do not submit secrets, credentials, personal contact details, or exploit payloads through public property/contact forms. Report security concerns privately to the verified repository or service owner using the organisation's approved internal channel.

## Security boundaries

- Sites/ChatGPT SIWC establishes identity; application roles establish authorization.
- D1 is authoritative for roles, leads, submissions, settings, and media metadata.
- R2 is authoritative for uploaded bytes and must not expose unreviewed owner submissions publicly.
- Public form input is untrusted even after client-side validation.
- Browser storage is only an anonymous favorites convenience, never an authorization or business-data source of truth.

## Required controls

- Keep admin and private APIs server-authorized.
- Validate every write with the matching Zod schema.
- Use prepared D1 statements and explicit field mapping; do not accept mass-assigned records.
- Preserve content-size, file-count, MIME, extension, rate-limit, and safe-key checks.
- Keep safe error responses; never return stack traces, SQL, binding details, or secret values.
- Review migration SQL and backup production data before destructive changes.
- Rotate and remove bootstrap admin environment allowlists after initial role assignment.
- Keep dependencies updated through reviewed changes. Do not apply breaking automated audit fixes directly to production.

## Supported scope

Security review covers the application files in this workspace, generated D1 migrations, and Sites runtime configuration. It does not cover third-party image hosts, email providers, custom domains, or a future Vercel/PostgreSQL adapter unless those are explicitly added and reviewed.
