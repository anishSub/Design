## 2024-05-18 - Adding Accessible Properties to Icon-only Buttons
**Learning:** The existing icon-only buttons lacked standard ARIA properties (`aria-label`, `aria-hidden`) which reduces clarity for screen readers. Using Material Symbols required us to set `aria-hidden="true"` on the inner span.
**Action:** Ensure that all icon-only interactive elements in similar contexts across the application correctly implement `aria-label`, `title`, and `focus-visible` classes, while also hiding semantic-less icons using `aria-hidden`.
