## 2025-05-14 - Accessible Overlays
**Learning:** Using `:hover` alone to reveal critical information (like project links or descriptions) creates an accessibility barrier for keyboard and screen reader users. The information remains hidden unless a mouse hover is triggered.
**Action:** Use `:focus-within` on the parent container to reveal overlays when keyboard users tab into interactive elements within that container. This ensures parity between mouse and keyboard experiences.
