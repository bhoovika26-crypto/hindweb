# Design System — Hindustan Saw Mill & Wood Industries

## 1. Brand Colour Palette (Strict)
- **Sage Mist (`--sage-mist`):** `#DCE0D9` — Primary website background, light editorial sections, admin dashboard background.
- **Pebble Beige (`--pebble-beige`):** `#C1BCAC` — Alternate page sections, product showcase backgrounds, subtle visual transitions.
- **Muted Olive (`--muted-olive`):** `#878472` — Accent elements, secondary buttons, decorative lines, subtle interactive elements.
- **Earth Brown (`--earth-brown`):** `#494331` — Primary buttons, important headings, brand elements, navigation accents.
- **Deep Charcoal (`--deep-charcoal`):** `#222222` — Body text, cinematic dark sections, footer, dark product showcases.

## 2. Typography
- **Display / Editorial Headlines:** `Cormorant Garamond` (weights 400, 500, 600; normal & italic)
- **Body / UI / Navigation / Tables:** `Manrope` (weights 300, 400, 500, 600, 700)
- **Fluid Scale (`clamp`):**
  - Hero Display: `clamp(2.75rem, 6vw, 5.75rem)`
  - Section H2: `clamp(2rem, 3.8vw, 3.5rem)`
  - Editorial H3: `clamp(1.375rem, 2.2vw, 2rem)`
  - Body Lead: `clamp(1.0625rem, 1.3vw, 1.25rem)`
  - Small Uppercase Label: `0.75rem`, `letter-spacing: 0.18em`, `text-transform: uppercase`

## 3. Motion Design Principles
- **Scroll:** Lenis smooth scrolling on desktop public routes (respecting `prefers-reduced-motion`).
- **ScrollTrigger:** GSAP + ScrollTrigger for the 8-stage illustrative timber transformation sequence, stacked photo expansion, clipped reveals (`clip-path`), and restrained parallax depth.
- **Custom Cursor:** Desktop-only dual-ring cursor (dot + lagging outer ring) with contextual labels (`VIEW`, `EXPLORE`, `DRAG`, `READ`, `ZOOM`, `NEXT`) and magnetic button attraction. Automatically disabled on touch devices, inputs, and `prefers-reduced-motion: reduce`.
- **Page Transitions:** Short, crisp Earth Brown / Sage Mist architectural curtain transition without blocking browser back/forward navigation.
- **Admin Dashboard:** Clean, practical, zero-distraction UI using the exact earthy colour palette without heavy cinematic animations.
