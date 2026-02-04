## 2025-05-15 - [Keyboard Accessibility for Hover Content]
**Learning:** Content that is only visible on hover (e.g., project overlays) is inaccessible to keyboard users. Using the `:focus-within` pseudo-class on the parent container allows the content to be revealed when any child element (like a link or button) receives focus.
**Action:** Always verify if interactive elements are hidden behind hover states and use `:focus-within` to ensure parity for keyboard navigation.
