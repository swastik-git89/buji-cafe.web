# Project memory

## Product intent & audience

- Single-page marketing site for **Buji Cafe**, a neighbourhood cafe in Bandra, Mumbai. Target: locals and visitors browsing on phones first, then tablet/desktop.
- Must feel warm, cosy, creative, handmade — explicitly not a generic template.
- Ten sections: Hero, Our Story, Menu (tabbed, ₹, veg/non-veg, "Buji Special" tags), Memory Wall gallery (polaroids with flip captions + filters + full-screen swipe), Mood Picker (drink + dish suggestion), Events, Reservation (pre-filled WhatsApp message), Reviews, Visit Us (live Open/Closed in India time + embedded map), Contact/Footer.
- Floating WhatsApp button site-wide opens `wa.me` with a greeting message; mobile sticky bottom bar (Menu / Reserve / Directions / WhatsApp) must not be covered by it.
- No invented content: reviews, awards, and cafe history must not be fabricated. Missing details use clearly marked placeholders.

## Brand personality & voice

- Personal, handcrafted, neighbourhood charm; a touch of Bandra (street art, old bungalows, sea breeze) woven into visuals/copy.
- Handwritten-font "notes" used for captions, tags, and small flourishes.

## Visual design & UX direction

- Palette: cream `#F6EDE0`, coffee brown `#4A2E22`, terracotta `#C4673F`, sage green `#8A9A7B`, soft warm glow highlights.
- Type: elegant serif headings, clean sans-serif body, handwritten accent font.
- Texture/decor: paper texture, hand-drawn doodles, coffee-ring stains, rounded cards.
- Signature interactions (subtle/smooth): animated steam on hero coffee cup, day/evening mode toggle (evening = warm fairy-light tones), scroll-triggered fade-in sections, scroll-progress coffee cup that fills.
- Memory Wall: polaroids at playful angles, pinned-board look; tap to flip → handwritten caption; filter by Food/Space/Moments; full-screen viewer with swipe (touch) / arrow keys (desktop).
- Mobile-first; large tap targets, readable text, good contrast, image alt text (accessibility). Reduced-motion preference respected across all animations. Performance: compressed, lazy-loaded images, light animations.
- Reviews submission persists to a backend; only cafe-approved reviews display — empty state until then.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI/icon packages.
- All editable cafe facts centralized in `src/data/cafeData.ts` (address, phone/WhatsApp, email, Instagram, hours, menu items/prices).
- Reservation flow is WhatsApp-deep-link based (no backend booking needed).
- Open/Closed computed live from Asia/Kolkata time.
- Build verified clean (compile + typecheck) at delivery.

## Open questions & assumptions

- Placeholders pending from owner: full address, phone/WhatsApp number (currently `91XXXXXXXXXX`), email, Instagram handle, opening hours, and real menu items/prices.
- Map embed and Get Directions currently point to Bandra West generally until the exact address is provided.
- Reviews backend exists for submission/approval; approval workflow/owner UI not yet specified.