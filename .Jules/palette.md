## 2024-06-30 - Password Visibility Toggle Input Overlap
**Learning:** When adding absolute-positioned interactive elements like a show/hide toggle inside input fields, the text cursor can overlap the icon if padding isn't explicitly reserved for it.
**Action:** Always apply right padding (e.g., `pr-12` in Tailwind) to text inputs that house right-aligned absolutely positioned elements to preserve readability and click targets.
