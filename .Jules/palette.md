## 2024-07-25 - Accessible External Links

**Learning:** For external links that open in a new tab (`target="_blank"`), it's crucial to provide an explicit `aria-label`. This label should inform screen reader users about the link's destination and the fact that it will open in a new tab. Relying on visual cues like an icon alone is insufficient for accessibility.

**Action:** When implementing external links, always include a descriptive `aria-label` like "View project on GitHub (opens in a new tab)" to ensure a clear and accessible experience for screen reader users.
