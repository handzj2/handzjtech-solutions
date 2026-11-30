# DESIGN SYSTEM — HandzJ Signature DNA

## Status
Official colour DNA and dimensional identity language for HandzJ Tech Solutions
and product expressions. Official interlocked H/J logo assets in `/public` remain
authoritative — do not redraw or replace them.

## Master brand
- **Name:** HandzJ Tech Solutions
- **Tagline:** We Build Brands. We Power Systems. We Drive Growth.
- **Logo:** Existing production assets (`logo.png`, `icon-192.png`, favicons).
  Use `components/brand/BrandMark.tsx` — never invent a substitute monogram in CSS.

## Official colour DNA

| Role | Hex | Use |
|------|-----|-----|
| Deep Ink | `#101820` | Primary dark foundation |
| Graphite | `#263238` | Structural surfaces |
| Warm Ivory | `#F7F5EF` | Light backgrounds / light type on dark |
| Signal Green | `#16836A` | Brand expression |
| Deep Green | `#0D5C4A` | Depth / pressed |
| Amber | `#D99A2B` | Distinctive highlights / strike |
| Silver | `#C5CCD3` | Material treatment only |
| Silver deep | `#8A949E` | Metal depth |

CSS variables in `app/globals.css`; Tailwind map in `tailwind.config.ts`.

## Typography
- System UI stack (no external font fetch in V1).
- Display wordmarks: `.hj-wordmark` — geometric, tight tracking, letter-level colour.
- Body: readable weights; avoid tracked-out uppercase eyebrows everywhere.

## HandzJ Strike
Reusable device: `components/brand/HandzJStrike.tsx` + `.hj-strike` utilities.
- Amber — emphasis / transformation
- Green — progress / solutions
- Ivory — contrast on dark
Use sparingly; art-directed, not decorative noise.

## Product wordmarks
`components/brand/ProductWordmark.tsx` — designed lettering per product:
- `kazi` (approved treatment; public name still gated)
- `operations-diagnostic` (working diagnostic feature name)
- `hz-sente`, `hz-finance`, `hz-pos`
- `bingo-vintage`, `digital-receipts`
- `handzj` parent wordmark

SVG exports under `public/brand/` for social / external use:
- `avatar-hj.svg` — compact HJ monogram for profile images
- `wordmark-kazi.svg`, `wordmark-operations-diagnostic.svg`

## Dimensional language
- `.hj-surface-dark` / `.hj-surface-green` / `.hj-surface-metal`
- Tailwind: `bg-hj-dark`, `bg-hj-green`, `bg-hj-metal`, `shadow-hj-depth`
Depth is for brand panels and product identity — not every UI control.

## Section rhythm
Alternate Warm Ivory and Deep Ink sections. Not every block needs a card.

## Explicitly avoided
- Generic SaaS templates, neon gradients, heavy glassmorphism
- Flat typed product names without wordmark treatment
- Replacing official logo with generated artwork
- Uncontrolled 3D on every component
- Stock photos as fake HandzJ facilities

## Acceptance checks
1. Looks related to HandzJ without restating the name on every mark  
2. Name feels designed  
3. Depth is believable and purposeful  
4. Typography is strong and readable  
5. Colour hierarchy is intentional  
6. Product retains its own personality  
7. Works in real UI and at small sizes  
