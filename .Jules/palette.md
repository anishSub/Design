## 2024-04-11 - Icon Button Accessibility
**Learning:** In this application, Material Symbols are used by placing the text of the icon inside a `span` (e.g., `<span className="material-symbols-outlined">notifications</span>`). Screen readers will read the literal text 'notifications' instead of understanding it as a decorative icon.
**Action:** When making icon buttons accessible, always add `aria-hidden="true"` to the `span` containing the material symbol to hide the literal text from screen readers, and place the true descriptive text in the `aria-label` of the parent `button` or `a` tag.
