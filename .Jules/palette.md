## 2025-05-14 - Accessing hover-only overlays with keyboard
**Learning:** In designs where critical information or links are hidden within hover-triggered overlays (like project cards), keyboard users are locked out of that content. Using the `:focus-within` pseudo-class on the parent container allows the overlay to become visible when any element inside it receives focus.
**Action:** Always check for hover-only overlays and apply `:focus-within` to ensure accessibility for keyboard and screen reader users.
