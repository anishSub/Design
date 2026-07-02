## 2026-07-02 - Adding Password Visibility Toggles

**Learning:** When adding absolute-positioned interactive elements like password show/hide toggles inside input fields, it's critical to ensure the input field has sufficient padding (e.g., `pr-12` in Tailwind) to prevent the user's input text from colliding with or hiding behind the toggle button.

**Action:** Always add sufficient trailing padding to the parent input when embedding absolute positioned elements inside it to maintain readable text.
