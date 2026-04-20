## 2024-04-20 - Inaccessible Icon-Only Controls Pattern
**Learning:** Found a widespread pattern across the application where icon-only buttons (like notifications, profile, etc.) using Material Symbols lack accessible names (ARIA labels) and have the icon text exposed to screen readers.
**Action:** When adding or updating icon-only interactive elements, always ensure `aria-label` and `title` are provided on the parent element, `aria-hidden="true"` is added to the icon `span`, and proper keyboard focus states (`focus-visible:ring-2 focus-visible:ring-primary outline-none`) are included.
