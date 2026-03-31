# Design System Strategy: The Institutional Anchor

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Institutional Anchor."** 

In the Ghanaian real estate market, trust is the ultimate currency. To move beyond the "generic SaaS" look, this system rejects thin lines and cluttered grids in favor of **Architectural Depth**. We treat the UI not as a flat screen, but as a series of heavy, secure, and interlocking slabs. By utilizing intentional asymmetry—such as oversized display typography paired with compact, data-dense modules—we create an editorial feel that commands authority while remaining accessible to property moguls.

The goal is a "Quiet Luxury" for B2B: high-contrast typography, massive breathing room (whitespace), and a complete absence of traditional borders.

---

## 2. Colors: Tonal Authority
This palette balances the "Deep Blue" of stability with "Growth Green" accents, executed through Material 3 logic.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using `1px solid` borders for sectioning or containment. 
Boundaries must be defined by background shifts. Use `surface_container_low` (#f3f4f5) for your main canvas and `surface_container_lowest` (#ffffff) for primary content cards. This creates a natural "lift" that feels expensive and modern, rather than "boxy."

### Surface Hierarchy & Nesting
Treat the UI as a physical stack:
1.  **Base Layer:** `background` (#f8f9fa)
2.  **Sectional Layer:** `surface_container` (#edeeef)
3.  **Actionable Layer (Cards/Inputs):** `surface_container_lowest` (#ffffff)

### The "Glass & Signature Texture" Rule
For high-impact areas (e.g., "Total Portfolio Value" headers), use a subtle linear gradient:
- **Signature Gradient:** `primary` (#001e40) to `primary_container` (#003366) at a 135° angle.
- **Glassmorphism:** For floating navigation or modal overlays, use `surface` at 80% opacity with a `24px` backdrop blur. This ensures the Ghanaian sunlight "bleeds" through the UI, softening the industrial blues.

---

## 3. Typography: Editorial Precision
We pair **Manrope** (Display/Headline) for a modern, geometric authority with **Inter** (Title/Body) for maximum legibility in complex rental ledgers.

*   **Display LG (Manrope, 3.5rem):** Used exclusively for empty states or "Big Number" hero stats (e.g., Total Rent Collected).
*   **Headline SM (Manrope, 1.5rem):** The standard for page titles. Bold, confident, and anchored.
*   **Title SM (Inter, 1rem):** Used for data table headers and card titles.
*   **Body MD (Inter, 0.875rem):** The workhorse for all tenant details and property descriptions.
*   **Label SM (Inter, 0.6875rem):** Used for micro-copy and status indicators.

**Typographic Intent:** Use wide letter-spacing (0.05em) for `Label` styles to evoke a premium, "stamped" institutional feel.

---

## 4. Elevation & Depth: Tonal Layering
We do not use shadows to create "pop"; we use them to create **Presence**.

*   **The Layering Principle:** A `surface_container_highest` (#e1e3e4) element should sit behind a `surface_container_lowest` (#ffffff) element to indicate hierarchy. No borders required.
*   **Ambient Shadows:** For floating elements like Modals, use a shadow with `blur: 40px`, `y: 20px`, and color `on_surface` (#191c1d) at **4% opacity**. It should be felt, not seen.
*   **The Ghost Border:** If a form field requires a container on a white background, use `outline_variant` (#c3c6d1) at **20% opacity**. Never use a 100% opaque border.

---

## 5. Iconography: Contextual Precision
**Strict Mandate:** Designers and developers are prohibited from using emojis. All visual anchors must use the **Lucide React** icon library.

### Technical Implementation
*   **Default Weight:** Use a stroke width of `2` (default) for standard UI actions and `1.5` for large, decorative hero icons.
*   **Sizing Hierarchy:**
    *   **Actionable (Header/Buttons):** `18px` or `20px` (size={18/20}).
    *   **Navigational (Sidebar):** `20px` (size={20}).
    *   **Decorative (Large Cards/Empty States):** `32px` or `40px` (size={32/40}).
*   **Coloration:** Icons should inherit `on_surface` at `40%` opacity for neutral states and `primary` for active or highlighted states.

---

## 6. Components

### Data Tables (The Ledger)
*   **Structure:** No vertical or horizontal lines. Use `surface_container_low` for the header row and `surface_container_lowest` for even rows. 
*   **Spacing:** Use `spacing.4` (1rem) for vertical cell padding to let the data breathe.

### Form Elements
*   **Input Fields:** Use a "Filled" style with `surface_container_high` (#e7e8e9) as the base. Upon focus, transition the background to `surface_container_lowest` (#ffffff) with a 2px `primary` bottom-bar only.
*   **Validation:** Error states use `error` (#ba1a1a) text with `error_container` (#ffdad6) as a subtle background glow.

### Status Indicators (Compliance)
*   **Verified/Paid:** Use `on_secondary_container` (#436b58) text on a `secondary_container` (#beead1) chip.
*   **Pending/Overdue:** Use `on_error_container` (#93000a) on `error_container` (#ffdad6).
*   **Shape:** All chips must use `rounded.full` (9999px) to contrast against the architectural squareness of the layout.

### Buttons
*   **Primary:** `primary` (#001e40) background with `on_primary` (#ffffff) text. Use `rounded.md` (0.375rem).
*   **Secondary:** `secondary_container` (#beead1) with `on_secondary_container` (#436b58). This "Success Green" variation is reserved for "Collect Rent" or "Approve Lease" actions.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use `spacing.12` (3rem) or `spacing.16` (4rem) between major content sections. Ghanaian landlords need clarity, not density.
*   **Do** use `secondary` (#3f6653) sparingly as an accent color to highlight financial growth and successful compliance.
*   **Do** align all text to a strict baseline grid to maintain the "Institutional" feel.

### Don’t
*   **Don’t** use black (#000000). Use `on_surface` (#191c1d) for text to keep the interface soft and professional.
*   **Don’t** use "Drop Shadows" on cards. Use tonal shifts between `surface_container` tiers instead.
*   **Don’t** use dividers/lines to separate list items. Use `spacing.2` (0.5rem) of clear space instead.