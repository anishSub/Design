## 2024-05-09 - Accessible Icon Buttons
**Learning:** Found multiple instances where icon-only buttons lacked accessible names (ARIA labels) and visual focus states for keyboard users. Adding aria-hidden to the material icon inner spans and aria-label+focus states to the wrapping buttons is essential.
**Action:** Implemented accessibility attributes globally on icon buttons to ensure full compatibility with screen readers and keyboard navigation.
