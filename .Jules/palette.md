## 2024-06-25 - Icon-only Interactive Elements Accessibility

**Learning:** When using Material Symbols (via `<span className="material-symbols-outlined">`) inside interactive elements like buttons or links that don't have visible text, screen readers may read the icon name (e.g., "notifications") or nothing at all, which is a poor experience. In this app, many icon-only elements in the header lack proper ARIA labels and focus states.

**Action:** Standardized the pattern for icon-only buttons/links:
1.  Provide the accessible name directly on the parent interactive element using `aria-label` and `title`.
2.  Add `aria-hidden="true"` to the inner `<span>` containing the Material Symbol text to hide it from screen readers.
3.  Ensure robust keyboard navigation by adding explicit focus states using Tailwind classes like `focus-visible:ring-2 focus-visible:ring-primary outline-none`.
