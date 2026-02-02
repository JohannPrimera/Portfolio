## 2025-01-24 - [Keyboard Accessibility for Hover Overlays]
**Learning:** Hover-triggered overlays (like project details) are inaccessible to keyboard users unless explicitly handled. Using `:focus-within` on the parent container is an effective way to make this content visible during keyboard navigation.
**Action:** Always check for hover-only information and apply `:focus-within` or similar techniques to ensure parity for keyboard and screen reader users.
