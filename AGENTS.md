# KCROC agent design contract — Signature Editorial 5.0

Applies to all KCROC frontend work in app/frontend, English and Arabic. This is a KCROC-specific adaptation of the design principles in [Unslop](https://github.com/heydamir/unslop/tree/main/skills/unslop), not a third-party runtime dependency or a claim that the upstream skill is installed. Existing owner policies and validated SEO/accessibility contracts take precedence.

## Direction
A real Hawalli component-level repair laboratory, not a generic SaaS dashboard. Preserve graphite, copper, warm paper and the actual logo. Keep Plus Jakarta Sans for English and the self-hosted IBM Plex Sans Arabic for Arabic. Retain semantic status colors and functional WhatsApp green. Use purposeful repair photography and trustworthy factual copy.

## Design implementation
- Prefer shared existing components and scoped styles; avoid blanket resets, duplicated CSS and broad overrides that break mixed light/dark sections. Use 4px spacing increments where practical, logical properties and a readable hierarchy. Retain existing 44px interactive targets and focus indications. Prefer medium/semibold weights, no synthetic Arabic bold or tracking.
- Use solid surfaces, subtle neutral shadows and one dominant brand action per decision area. Reserve extra colors for semantic status and technical meaning. Remove decorative gradients, glow, gratuitous badges and nonfunctional looping motion; retain overlays only where required for legibility, preserve functional state changes and honor reduced motion.
- Use meaningful photography with intrinsic dimensions and appropriate aspect ratios. Never stretch a photo to match a long text column, enlarge a low-resolution image merely to fill a gap, leave an empty rail after a short photo, or insert decorative filler. Choose an inline figure or full-width figure when a side-by-side layout cannot balance the copy and visual. Do not fabricate workshop evidence. Follow KCROC_IMAGE_POLICY.md, including the once-per-page image rule and retired assets.
- Preserve the three visual treatments where applicable: meaningful hero, contextually paired content visual, and editorial full-width/inline visual when warranted. Do not force three visuals if relevant material is unavailable. Preserve captions, source dimensions, alt text, lazy loading for below-fold content and prioritized LCP assets.
- Preserve intelligent sticky navigation and responsive anchors on editorial pages. Check scroll, keyboard and touch interaction, short-height viewports, and opening/closing the TOC. Do not change existing data attributes merely to advertise a version number.
- Preserve English/Arabic parity according to existing policy (news, guides and blog exceptions), natural Kuwaiti Arabic copy, direction, logical alignment, digit/technical-token readability, and mobile navigation. Do not assume mirrored desktop CSS is sufficient.

## Protected business and SEO contracts
For an update or upgrade to a page with an active English/Arabic twin, review both routes in the same change. Apply equivalent customer-facing improvements in both languages, including service scope, pricing, warranty, booking, relevant content and structured data. Use each locale’s natural wording, then verify both rendered routes before release.

Never change service scope, prices, guarantees, contact details, evidence, or existing owner restrictions during a design-only pass. No invented claims, API credentials, new tracking or runtime dependencies. Preserve routes, canonical and hreflang relationships, heading semantics, internal links, static prerendered content, metadata, schema, robots directives and sitemap. Do not edit generated graph outputs manually. Keep service CTAs, booking, consent and existing accessibility contracts intact.

## Release checklist
1. Review README.md and KCROC_IMAGE_POLICY.md; inspect current authoritative source and validators before editing. Work from main in a review branch; keep diffs focused.
2. From app/frontend run pnpm install --frozen-lockfile (Node 22, pnpm 8.10.0), pnpm run lint and pnpm run build; fix failures without bypassing existing checks. Use pnpm run validate:page-images for imagery changes.
3. Review actual preview screenshots at 360, 390, 768, 1024 and 1440px widths in both directions as appropriate. Cover EN/AR home, representative service, brand, location, problem, pricing and booking pages plus guides/blog/news. Check overflow, balanced visual rails, contrast on light/dark surfaces, keyboard focus, reduced motion, sticky navigation, mobile contact controls and CTA functionality. Check representative pages at 200% zoom. Preserve WCAG AA and existing performance budgets.
4. Compare SEO/SSG output against main, including canonical, hreflang, indexability, schema, link and image audits. Review visual evidence before merging; verify production after deployment. Report checks actually run, failures and untested items. Never claim whole-site visual certification from static code inspection alone.

The initial 5.0 foundation is a refinement of shared styling and the existing Signature Editorial 4.x adapter; retain compatibility markers and migrate further page families only after preview review.
