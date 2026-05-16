## 2024-05-16 - Accessible Icon Buttons
**Learning:** Icon-only buttons with text content inside (like Material Symbols) need both an accessible name on the parent element AND aria-hidden="true" on the text content to prevent redundant or confusing screen reader announcements.
**Action:** Always add aria-hidden="true" to <span className="material-symbols-outlined"> when an aria-label is provided on the parent.
