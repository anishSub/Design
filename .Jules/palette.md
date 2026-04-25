## 2024-05-16 - Top NavBar Focus Styles and ARIA labels

**Learning:** Ensure that any element handling interactive actions, specifically inside `<nav>` elements, such as generic notification icons and avatar links, properly handle keyboard focus (using classes like `focus-visible:ring-2 focus-visible:ring-primary outline-none`) to provide an adequate experience to power users and accessibility devices. We should also not forget `aria-label`, `title`, and correctly use `aria-hidden` in ligatures to ensure semantic meaning is adequately available in DOM.

**Action:** Ensure these accessibility attributes and visible interactions are accounted for in components handling interactive UI actions, specifically to support navigation, across all pages.
