## 2024-07-25 - Enhancing External Links with Icons and ARIA Labels

**Learning:** Replacing ambiguous text indicators (like '→') on external links (`target='_blank'`) with a universally recognized external link icon significantly improves clarity. Combining this with a descriptive `aria-label` that specifies the destination and the "opens in a new tab" behavior is a powerful and low-effort accessibility win. For this static site, repeating an optimized inline SVG is a pragmatic approach.

**Action:** Prioritize checking for ambiguous external links in future tasks. Always pair a visual icon with a descriptive `aria-label` for links that open in a new tab to ensure the experience is clear for both visual and non-visual users.