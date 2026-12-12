# Accessibility and Validation Notes

This document describes the accessibility, responsive design, and validation work included in this portfolio. It also records Lighthouse results from different stages of development. These results reflect the tested versions and do not guarantee that every accessibility issue has been resolved.

## Implemented

- Semantic `header`, `nav`, `main`, `section`, `article`, `figure`, and `footer` elements.
- Skip link to the main content.
- Descriptive navigation labels, meaningful link text, and alternative text for the portrait and process figures.
- Keyboard-visible focus indicators.
- Theme and mobile-navigation controls with state communicated through ARIA attributes.
- Project filter controls with `aria-pressed` and a polite live status message.
- Mobile-first responsive layout with breakpoints at 420px, 680px, 900px, and 1200px.
- Reduced-motion preference support.
- Responsive image delivery improvements to reduce image file size and improve loading performance.

## Historical Audit (Original Lab Version)

The original lab audit dated November 5, 2026 reported:

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 68 | 91 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

These scores belong to the earlier lab version, not the updated portfolio. The original `Mobile.png` and `Desktop.png` files are retained as historical evidence only.

## Latest Lighthouse Results (December 12, 2026)

The updated portfolio was tested using Lighthouse 13.7.0 on both mobile and desktop.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 99 | 96 |
| Accessibility | 96 | 96 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

The latest results show improvements in loading performance, especially on mobile. Mobile Largest Contentful Paint (LCP) improved to 2.0 seconds, while desktop LCP measured 0.4 seconds.

Some issues remain:
- Lighthouse still reports a color contrast issue under Accessibility.
- Desktop Cumulative Layout Shift (CLS) is 0.116, while mobile CLS is 0.062.
- These results are from the tested session and may vary between runs.

