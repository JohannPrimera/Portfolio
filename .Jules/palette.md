## 2025-05-14 - Accessible Overlays with :focus-within
**Learning:** Project information hidden within hover-triggered overlays (like `.project-overlay` inside `.project-card`) is completely inaccessible to keyboard users unless the parent container is also styled with the `:focus-within` pseudo-class.
**Action:** Always check for hover-triggered content and ensure it becomes visible when children receive focus by applying `:focus-within` to the parent container.

## 2025-05-14 - Localized Accessibility
**Learning:** When adding ARIA labels or accessibility descriptions to a site that uses a language other than English (e.g., `lang="es"`), all labels must be provided in that same language to ensure a consistent experience for screen reader users.
**Action:** Verify the `lang` attribute of the document before adding ARIA labels and use the corresponding language for all accessibility text.
