# Accessibility and validation notes

This document describes the accessibility work included in this portfolio. It is not a claim that the final version has passed every audit.

## Implemented
- Semantic `header`, `nav`, `main`, `section`, `article`, `figure`, and `footer` elements.
- Skip link to the main content.
- Descriptive navigation labels, meaningful link text, and alternative text for the portrait and process figures.
- Keyboard-visible focus indicators.
- Theme and mobile-navigation controls with state communicated through ARIA attributes.
- Project filter controls with `aria-pressed` and a polite live status message.
- Responsive layout with breakpoints at 420px, 680px, 900px, and 1200px.
- Reduced-motion preference support.

## Historical audit (original lab version)
The original lab audit dated November 5, 2026 reported:

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 68 | 91 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Those scores belong to the earlier lab version, not this updated portfolio. The original `Mobile.png` and `Desktop.png` files are retained as historical evidence only.

## Required before submission
1. Upload the final version to its intended public URL.
2. Run the W3C Nu HTML Checker on every HTML page and fix all errors.
3. Run PageSpeed Insights/Lighthouse on mobile and desktop. The course target is 95+; do not claim it until measured.
4. Test keyboard-only navigation, visible focus, mobile navigation, theme control, and project filters.
5. Check color contrast and verify that all project screenshots have useful alt text.
