# DESIGN SYSTEM — HandzJ Signature DNA (site-wide)

## Principle
Consistency means every element belongs to the same design family.
It does **not** mean every element is green, metallic, or struck through.
Headings, products, services and controls keep their own character.

## Master brand
- **Name:** HandzJ Tech Solutions  
- **Tagline:** We Build Brands. We Power Systems. We Drive Growth.  
- **Promise:** We make business operations work better.  
- **Logo:** Official assets in `/public` via `BrandMark` — never redrawn.  
- **Wordmark:** `ProductWordmark id="handzj"` for designed lettering of the company name.

## Colour DNA
Deep Ink `#101820` · Graphite `#263238` · Warm Ivory `#F7F5EF` · Signal Green `#16836A` · Deep Green `#0D5C4A` · Amber `#D99A2B` · Silver materials `#C5CCD3` / `#8A949E`

## Typography language
| Class / component | Role |
|-------------------|------|
| `.hj-heading` / `.hj-heading--display` | Page and section titles |
| `.hj-eyebrow` | Small uppercase labels (sparse) |
| `SectionHeading` | Shared heading + optional strike + eyebrow |
| `ProductWordmark` | Product and company designed names |
| Body | System UI, readable weight |

Strikes are **optional** and content-led — not applied to every heading.

## Interface DNA
| Element | Implementation |
|---------|----------------|
| Buttons | `Button` variants: primary, secondary, ghost, onDark |
| Nav | `.hj-nav-link` underline progress on hover |
| Forms | `.hj-field` |
| Panels | `.hj-panel` / `.hj-panel--dark` |
| Progress | `.hj-progress-track` / `.hj-progress-fill` |
| Surfaces | `.hj-surface-dark` etc. — brand panels only |

## 5D standard
Appearance · Hover · Click · Scroll · Glance — applied via tokens and shared components, not one-off styles.

## Explicitly avoided
Identical decoration on every block · generic SaaS cards · neon gradients · glassmorphism · fake stats · AI label spam · inventing product names
