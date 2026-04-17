## 2026-04-17 - Missing ARIA Labels and Focus Rings on Icon-Only Buttons
**Learning:** Icon-only buttons and links utilizing Material Symbols consistently lack `aria-label`, `title`, and keyboard focus styling (`focus-visible:ring-2 focus-visible:ring-primary outline-none`). Additionally, the inner symbol elements lack `aria-hidden="true"`, causing screen readers to read the symbol name instead of the action.
**Action:** Always verify icon-only interactive elements contain screen-reader friendly labels and proper keyboard focus states. Apply `aria-hidden="true"` to child icons.
