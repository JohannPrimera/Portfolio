## 2025-05-14 - Accessible Overlays via Focus-Within
**Learning:** Content hidden within hover-triggered overlays (like `.project-overlay` inside `.project-card`) is completely inaccessible to keyboard users unless the visibility is also triggered by focus.
**Action:** Always apply the `:focus-within` pseudo-class to parent containers of hover-overlays to ensure they reveal their content (and internal interactive elements) when a user tabs into them.
