## 2024-06-06 - [Password Toggle Pattern]
**Learning:** When adding absolute-positioned interactive elements inside input fields (e.g., a show/hide password toggle), the input field requires sufficient padding (e.g., `pr-12` in Tailwind) to prevent text from overlapping the button icon. Additionally, toggles must explicitly declare `type="button"` to avoid acting as unintended form submissions.
**Action:** Always verify input padding and button `type` attribute when absolutely positioning elements inside form inputs to maintain readability and prevent accidental submissions.
