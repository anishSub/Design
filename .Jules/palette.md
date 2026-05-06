## 2024-05-24 - [Dashboard Notification Button Accessibility]
**Learning:** Found that icon-only buttons using Material Symbols across this app often lack ARIA labels, focus states, and rely on screen readers reading the literal icon name (e.g., "notifications") which is confusing for accessibility users.
**Action:** Always add `aria-label`, `title`, and robust focus states (`focus-visible:ring-2 focus-visible:ring-primary outline-none`) to icon-only buttons, while ensuring the icon text itself is hidden from screen readers with `aria-hidden="true"`.
