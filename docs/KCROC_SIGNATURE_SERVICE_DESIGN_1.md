# KCROC Signature Service Design 1.0

## Reference and scope

The Laptop Cleaning & Thermal Paste service and its Arabic twin are the visual benchmark. All 27 current commercial repair page pairs use the common route-scoped design contract, including the 26 service directory entries and computer repair hub. The 10 newer bilingual expansion pairs keep the editorial template; the 17 legacy pairs adopt its shared visual tokens without flattening specialist interactions or safety semantics. Directories, brands, problems, locations, booking, pricing, news, blog and guides are excluded.

## Design rules

- Navy technical hero (#101b25 / #192a34), editorial paper (#f6f7f6), white reading surfaces, ink (#172832), muted ink (#50606b) and copper (#814321 / #e5ad81).
- English Plus Jakarta Sans; Arabic IBM Plex Sans Arabic, RTL, natural line heights and no tracking on Arabic headings.
- Consistent heading rhythm, card radii, focus outlines, readable FAQ panels and primary conversion action sizing. Preserve recognizable WhatsApp green.
- Preserve intentionally dark technical tools, selected quote states, emergency colors and safe service-specific pricing/diagnostic modules. Convert additional legacy sections to paper only after explicit browser verification of nested contrast.
- Images must be relevant and unique per page; use intrinsic aspect ratios for contextual photos, intentional cover framing for heroes, and no fixed-height letterboxing. Do not rename or crop to evade the unique-photo policy.
- Preserve all existing URLs, metadata, schema, internal links, translation, copy, prices and analytics. No new services, stock claims or pricing assumptions.

## Release gates

The existing service parity SSG validation checks the signature variant on every commercial EN/AR pair, and verifies excluded routes do not inherit the signature scope. Existing service expansion, image uniqueness, contrast and Arabic typography checks remain active.

Before merging/releasing, run the full build and inspect Vercel preview at 390, 768, 1024 and 1440 CSS px for every service pair. Check hero, CTA, photo crop, text contrast on nested cards, FAQ expansion, pricing, keyboard navigation, quote builders, RTL and overflow. Test final CTA links, sticky mobile conversion bar and all specialist interactions. Use the thermal service as a visual comparison baseline. Do not claim pixel-level approval or full WCAG compliance from static checks alone.

Future commercial services must be included in the route-scoped design contract and service parity validation. This first migration intentionally preserves legacy section geometry where a full editorial conversion would need independent rendering and contrast review.
