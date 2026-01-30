## 2025-05-14 - [Focus Visibility and Hidden Overlays]
**Learning:** In dark-themed portfolios, interactive elements hidden within hover-triggered overlays (like project details) create a "dead end" for keyboard users who can't see what they are focusing on.
**Action:** Always use `:focus-within` on the parent container to reveal these overlays when any child element receives keyboard focus, ensuring full visibility and navigation context.
