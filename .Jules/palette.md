## 2024-05-24 - Accessible Show/Hide Password Toggle
**Learning:** When adding absolute-positioned interactive elements inside input fields (like a show/hide password toggle), the input field requires sufficient padding (`pr-12` in Tailwind) to prevent text overlap. Also, explicitly setting `type="button"` is crucial to prevent unintended form submissions.
**Action:** Always ensure absolute-positioned elements within inputs are accounted for in the input's padding, and use `type="button"` for interactive form elements that aren't meant to submit.
