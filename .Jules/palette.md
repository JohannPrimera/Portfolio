## 2025-05-15 - [Accessible Project Overlays]
**Learning:** For portfolios using hover-triggered overlays (like `.project-overlay`), relying solely on `:hover` makes content inaccessible to keyboard users.
**Action:** Use `:focus-within` on the parent container to ensure overlays remain visible when any child element (like a link) receives focus. This ensures keyboard users can see and interact with the same information as mouse users.
