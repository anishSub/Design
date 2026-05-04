
## 2026-05-04 - Material Symbols Accessibility
**Learning:** Material Symbols text content can be read by screen readers, creating confusion for icon-only interactive elements.
**Action:** When using Material Symbols inside interactive elements like buttons or links, always add `aria-hidden="true"` to the `<span>` containing the symbol text to hide it from screen readers, and provide the accessible name directly on the parent element using `aria-label` and `title`.
