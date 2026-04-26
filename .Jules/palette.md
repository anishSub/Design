## 2024-04-26 - Missing Accessible Names on Icon Buttons
**Learning:** Found that icon-only buttons using Material Symbols across dashboard components lacked `aria-label`s and had the symbol text exposed to screen readers, creating a poor a11y experience.
**Action:** Implemented a pattern of adding `aria-label` to the parent button/link and `aria-hidden="true"` to the inner Material Symbol `<span>`, combined with proper `focus-visible` styling for keyboard navigation.
