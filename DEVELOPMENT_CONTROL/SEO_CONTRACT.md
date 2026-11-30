# SEO CONTRACT

## Status
Implemented for production Google indexing readiness (sitemap, robots.txt, metadata, structured data, Search Console verification hook).

## Implemented
- Unique page title and meta description per route.
- Canonical URL per route (via `metadataBase` + `alternates.canonical`).
- Open Graph metadata on primary routes.
- XML sitemap at `/sitemap.xml` (App Router `app/sitemap.ts`).
- robots.txt at `/robots.txt` (App Router `app/robots.ts`).
- Organization + WebSite JSON-LD (verified facts only; no address, no ratings).
- Google Search Console HTML-tag verification integration point (`lib/site.ts` + root metadata).
- Internal linking preserved via primary nav, footer legal nav, and in-page CTAs.

## Rules
- Primary market is Uganda — natural Uganda/service-area terminology only, no fabricated address, coordinates, or city "office" claims.
- No LocalBusiness structured data requiring an address until one is verified.
- No fabricated ratings, reviews, or aggregate scores.
- Do not invent routes for the sitemap; only ROUTE_CONTRACT public paths.
- Verification token must be supplied by the owner from Google Search Console; never invent one.
