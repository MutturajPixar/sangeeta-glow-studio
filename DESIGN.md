# Sangeeta Glow Studio — Design Brief

**Purpose**: Luxury beauty booking platform enabling appointment scheduling, lead capture, and payment for professional beautician services.
**Founder**: Sangeeta Kareli | **Studio**: Sangeeta Glow Studio | **Tagline**: Enhancing Beauty. Empowering You.

## Brand Essence
Premium, editorial, feminine, professional. Warm rose gold on cream — luxury beauty without playfulness or corporate sterility.

## Tone & Personality
Elegant, sophisticated, inviting, professional, warm. Anti: corporate-tech, generic, playful, cold.

## Color Palette (OKLCH)
| Role | Light | Dark | Purpose |
|------|-------|------|----------|
| Primary (Rose Gold) | L:0.75 C:0.15 H:40 | L:0.82 C:0.16 H:40 | Buttons, accents, highlights |
| Background | L:0.97 C:0.02 H:40 | L:0.14 C:0 H:0 | Page base, editorials |
| Secondary (Black) | L:0.12 C:0 H:0 | L:0.22 C:0 H:0 | Text, borders, depth |
| Muted (Blush) | L:0.92 C:0.02 H:40 | L:0.28 C:0 H:0 | Subtle backgrounds, zones |
| Success | L:0.65 C:0.12 H:35 | L:0.68 C:0.14 H:35 | Confirmations, positive states |

## Typography
| Use | Font | Weights | Scale |
|-----|------|---------|-------|
| Display/Headlines | Fraunces Serif | 400, 600 | 2.5rem–3rem |
| Body/UI | Lora Serif | 400, 600 | 1rem base, 0.875rem small |
| Mono/Code | System monospace | 400 | 0.875rem |

## Elevation & Depth
- **Card**: `shadow-elegant` (2px soft drop) + `border` (blush edge)
- **Elevated**: `shadow-luxury` (8–20px warm rose tint drop)
- **Subtle**: No shadow, transparent, `border` only

## Structural Zones
| Zone | Background | Border | Shadow | Use |
|------|-----------|--------|--------|-----|
| Header | Cream (card) | Blush bottom | Elegant | Logo, nav, branded |
| Content | Background (cream) | None | None | Editorial, whitespace-rich |
| Card | Card (off-white) | Blush | Elegant | Beautician profiles, forms |
| Section | Muted/40% (blush pale) | None | None | Feature containers, rhythm |
| Footer | Muted/60% (blush darker) | Blush top | None | Links, brand info |

## Spacing & Rhythm
- **Horizontal**: 1.5rem–2rem container padding, 1rem gutters
- **Vertical**: 2rem section breaks, 1rem–1.5rem card internal padding
- **Dense zones**: Beautician grid 3-col (desktop), 2-col (tablet), 1-col (mobile)

## Component Patterns
- **Buttons**: Rose gold background, cream text, rounded-lg (8px), `shadow-elegant` hover, smooth transition
- **Cards**: Cream + blush border, `shadow-elegant`, rounded-lg, 1.5rem padding
- **Forms**: Blush inputs, rose gold focus rings, serif labels, inline validation
- **Hero**: Large serif headline, warm imagery backdrop, CTA button centered
- **Navigation**: Horizontal logo + links, header elevated zone, no animation clutter

## Motion & Animation
- **Base transition**: `transition-smooth` (0.3s cubic-bezier)
- **Entrance**: `fadeIn` (0.4s), `slideUp` (0.5s) for cards/sections on scroll
- **Hover**: Subtle scale (1.02), text color shift to rose gold
- **Interactions**: Buttons lift slightly, forms glow faintly on focus
- **Anti-pattern**: Bounce, spin, flare, neon glow

## Responsive Breakpoints
- **Mobile**: < 640px (1-col grid, 1.5rem padding)
- **Tablet**: 640–1024px (2-col grid, 2rem padding)
- **Desktop**: ≥ 1024px (3-col grid, 2.5rem padding)

## Signature Detail
**Rose gold accents on cream**: Primary color is used sparingly on interactive elements (buttons, links, highlights), never as background noise. Creates luxury without saturation. Paired with warm serif faces (Fraunces + Lora), signals editorial, not corporate.

## Brand Assets
- Logo: Stylized 'S' silhouette forming woman's profile (black on cream hero)
- Hero imagery: Professional beauticians in black uniform with tools, diverse faces, high-quality photography
- Color accent: Rose gold (#D4A574 / OKLCH 0.75 0.15 40)

## Constraints
- PWA installable on iOS and Android
- Light mode primary; dark mode optional for future
- No full-page gradients, no neon, no generic Tailwind defaults
- All colors via CSS variables (OKLCH), no hex or rgb() literals
- Font loading: swap strategy (text visible immediately, serif face loads async)
