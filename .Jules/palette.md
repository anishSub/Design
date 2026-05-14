## 2024-05-14 - Improve Icon Button Accessibility
**Learning:** Found multiple icon-only buttons in `src/pages/Planner.tsx` (like notifications, more options, and the floating action button) that lack accessible names and keyboard focus outlines.
**Action:** Add `aria-label`, `aria-hidden="true"` to the inner icons, and ensure focus-visible rings are present.
