## 2024-03-22 - Material Symbols Screen Reader Issue
**Learning:** Material Symbols text is read aloud by screen readers if placed inside interactive elements like buttons, even if the icon is meant to be visual only.
**Action:** When using Material Symbols inside interactive elements like buttons or links, always add `aria-hidden="true"` to the `<span>` containing the symbol text to hide it from screen readers, and provide the accessible name directly on the parent element using `aria-label` and `title`.
