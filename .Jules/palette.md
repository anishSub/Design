## 2024-04-03 - Material Symbols Screen Reader Accessibility
**Learning:** When using Material Symbols inside interactive elements like buttons or links, screen readers will often read out the raw symbol text (e.g., "notifications") which can be confusing or redundant, especially if the element doesn't have a semantic label.
**Action:** Always add `aria-hidden="true"` to the `<span>` containing the Material Symbol text, and provide the accessible name directly on the interactive parent element using `aria-label` and `title`.
