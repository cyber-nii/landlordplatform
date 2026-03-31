# RentTrack GH: Institutional Anchor Design System

This document is the **Ground Truth** for the project UI. AI and human developers must strictly adhere to these tokens to prevent visual drift.

## 1. Typography Scales
- **Display Large (`.text-display-lg`):** 3.5rem, Bold, Manrope. Use for hero stats.
- **Headline Small (`.text-headline-sm`):** 1.5rem, Bold, Manrope. Use for page/section titles.
- **Title Small (`.text-title-sm`):** 1rem, SemiBold, Inter. Use for card titles/table headers.
- **Label Small (`.text-label-sm`):** 0.68rem, Bold, Inter, 0.08em Tracking. Use for micro-copy and tags.

## 2. Color Palette (Material 3 Tonal)
- **Primary:** `#001e40` (Deep Industrial Blue)
- **Secondary:** `#3f6653` (Success Green)
- **Surface Stack:** 
  - `background` (#f8f9fa)
  - `surface-low` (#f3f4f5) -> Sectional backgrounds
  - `surface-lowest` (#ffffff) -> Cards and Inputs

## 3. Spacing System (Rigid Scale)
- **Section Spacing:** `spacing-section` (4rem) -> Between major layout blocks.
- **Module Spacing:** `spacing-module` (3rem) -> Between grouped components.
- **Card Padding:** `spacing-card` (2.5rem) -> Inside primary content cards.
- **Inset Padding:** `spacing-inset` (1.5rem) -> For smaller UI elements.

## 4. The "No-Line" Mandate
- **Rule:** Never use `1px` solid borders for containment.
- **Implementation:** Define boundaries using background shifts (e.g., a `surface-lowest` card on a `surface-low` background).
- **Shadows:** Use `shadow-ambient` (4% opacity) for "presence," never for "pop."

## 5. Component Standards
- **Buttons:** `h-12`, `px-8`, `rounded-md`, `text-label-sm`.
- **Inputs:** "Filled" style using `surface-high`. On focus: `surface-lowest` background + `2px primary` bottom-bar.
- **Status Chips:** `rounded-full`, `px-6`, `py-1.5`, `text-label-sm`.
