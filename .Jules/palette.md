## 2024-05-18 - Missing Screen Reader Context on Material Symbol Buttons
**Learning:** Found an accessibility pattern where icon-only buttons using Material Symbols (`<span className="material-symbols-outlined">`) lack proper screen reader context and focus states for keyboard users.
**Action:** When working on navigation or icon buttons, add `aria-label`, `title`, and `focus-visible` classes to the interactive `<button>` element, and apply `aria-hidden="true"` to the inner `<span>` to prevent redundant/confusing announcements by screen readers.
