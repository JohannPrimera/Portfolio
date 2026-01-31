## 2025-05-14 - [Mobile Toggle Visibility in Tests]
**Learning:** The `#navbar-toggle` element is hidden on desktop viewports via `display: none`. Verification scripts using Playwright must explicitly set a mobile viewport size to test or screenshot this element.
**Action:** Always check the CSS media queries for interactive elements that might be viewport-dependent before writing verification scripts.

## 2025-05-14 - [Keyboard Accessibility for Hover Overlays]
**Learning:** Using `:focus-within` on a parent container allows keyboard users to reveal content that is otherwise only accessible via mouse hover, such as project link overlays.
**Action:** When identifying hover-triggered content, always implement a corresponding `:focus-within` or focus-based state for accessibility.
