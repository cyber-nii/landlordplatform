<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design System Strategy: The Institutional Anchor
All UI/UX development MUST adhere to the strategy defined in @[designguidelines.md]. 

### Core Tenets to Follow:
- **Tonal Hierarchy:** Prefer background shifts (`surface_container` tiers) over `1px solid` borders for sectioning. 
- **Typography:** Mandatory use of **Manrope** for Display/Headlines and **Inter** for Title/Body text.
- **Micro-copy:** Use wide letter-spacing (`0.05em`) for Label styles to evoke a premium, "stamped" institutional feel.
- **Actionable Elevation:** Surfaces should be layered (#f8f9fa → #edeeef → #ffffff) to create depth without relying on traditional box shadows.
- **Accessibility:** Use `on_surface` (#191c1d) for text instead of pure black for a professional, soft finish.
