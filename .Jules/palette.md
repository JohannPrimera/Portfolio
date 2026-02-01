## 2025-01-24 - [Keyboard Accessibility for Hover Content]
**Learning:** Content that is only visible on hover (like project descriptions or action links) is completely inaccessible to keyboard users unless explicitly triggered by focus states.
**Action:** Always use `:focus-within` on the parent container to reveal hover-triggered overlays when a child element (like a link) receives focus.
