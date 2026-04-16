## 2024-04-16 - Icon-Only Button A11y Pattern
**Learning:** Found a recurring pattern of icon-only buttons missing ARIA labels, focus states, and tooltips, particularly in header/navigation areas duplicated across pages like `src/pages/Profile.tsx`.
**Action:** Always add `aria-label`, `title`, `focus-visible:ring-2 focus-visible:ring-primary outline-none` to the button, and `aria-hidden="true"` to the inner Material Symbol `<span>`.
