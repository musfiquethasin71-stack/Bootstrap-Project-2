# OpenAir Adventure — MP-02 Simplified Final

This is a readability-focused refactor of the existing OpenAir Adventure student project. It is not a redesign. The original pages, visual direction, content, assets, and working interactions were kept as the reference.

## Preview the website

1. Extract this folder or the ZIP archive.
2. Open PowerShell in this folder and run:

   ```powershell
   python -m http.server 8000
   ```

3. Visit <http://localhost:8000>.
4. Stop the local server with `Ctrl+C`.

The logo and book covers are included. Bootstrap, Google Fonts, and some photography load from external URLs, so an internet connection is needed for the complete appearance.

## What changed

- Applied consistent four-space indentation and made the HTML easier to scan.
- Simplified excessive multi-line HTML attributes in the Shop and About pages without removing content or controls.
- Replaced 18 adjacent image-URL string concatenations in JavaScript with equivalent string literals.
- Removed one redundant mobile filter-bar rule and an unused `.comparison-wrap` selector entry; separated a joined product-author rule for readability.
- Kept the existing page structure, original assets, all 17 literal Shop product cards, Bootstrap usage, and the website's existing behavior.
- Did not add a framework, dependency, generated product markup, or new feature.

## Before-and-after source statistics

Line counts include blank lines. Byte counts are the source-file sizes before and after the refactor.

| File | Before lines | Final lines | Fewer lines | Before bytes | Final bytes |
|---|---:|---:|---:|---:|---:|
| `index.html` | 704 | 698 | 0.9% | 41,090 | 49,733 |
| `shop.html` | 1,136 | 605 | 46.7% | 50,612 | 53,236 |
| `about.html` | 1,111 | 423 | 61.9% | 34,631 | 30,300 |
| `styles.css` | 1,846 | 1,844 | 0.1% | 40,555 | 44,776 |
| `script.js` | 1,973 | 1,937 | 1.8% | 62,288 | 68,697 |
| **Total** | **6,770** | **5,507** | **18.7%** | **229,176** | **246,742** |

The source has 1,263 fewer physical lines, but its total byte size increased by about 7.7%. Four-space indentation and clearer formatting add whitespace, so the line reduction is not a file-size or performance optimization. The goal was to make the code easier for students to read, not to minify it.

Some complexity remains because the website has multiple pages, a working shopping cart, search and filters, a trip builder, theme controls, and responsive layouts. The product cards remain directly in the HTML; JavaScript coordinates shared interactions and stores demo cart state in the browser.

## Regression checks

- Saved 12 before and 12 after screenshots in `evidence\before` and `evidence\after`. They cover Home, Shop, and About in light mode at 390, 768, and 1280 CSS pixels, plus each page in dark mode at 1280 pixels. Reviewed pairs showed no visible redesign.
- Compared page structure before and after: tag counts, IDs, headings, links, images and alt text, buttons, product IDs, and forms matched. The pages contained 507 Home elements, 663 Shop elements, and 338 About elements; Shop retained all 17 product cards.
- Checked horizontal overflow at 390, 768, and 1280 CSS pixels on all three pages in both light and dark modes: none found.
- Exercised splash dismissal, theme persistence, mobile navigation, navbar search, product search/filter/sort, quick view, cart add/quantity/remove, demo checkout, Builder progress and recommendation, and the contact and newsletter forms.
- Checked relative page and asset references: no missing local targets found. No JavaScript errors were observed in the tested flows.
- A Chromium `aria-hidden` focus warning was observed while dismissing a modal. It was also present on the protected original and is not introduced by this refactor.

These are focused browser checks, not a claim of pixel-perfect equivalence across every browser or device. Screenshots are provided so the team can review the comparisons directly.

## Student-friendly code overview

- **HTML** (`index.html`, `shop.html`, `about.html`) contains the page content, navigation, product cards, forms, and controls. Product buttons identify their action and product with `data-action` and `data-id` attributes.
- **CSS** (`styles.css`) controls layout, responsive behavior, light and dark themes, and component appearance.
- **JavaScript** (`script.js`) listens for page interactions, updates the cart and Builder, and saves demo preferences/cart data in browser storage. A shared click handler reads the buttons' data attributes and calls the matching function.
- **Assets** are the supplied logo and two book covers. Some page photography is loaded from external image URLs.

For a presentation, trace one action end to end: a product button in the HTML has `data-action="add"` and a product ID; the shared JavaScript click handler reads those values; the cart updates and displays the result. The same approach can be used to explain filters, theme controls, and Builder answers.

### Questions students can answer

- **Why are the product cards in the HTML?** They remain easy to find and edit directly, as required for this introductory project.
- **What does JavaScript do?** It connects controls to behaviors such as cart updates, filtering, theme changes, and Builder recommendations; it does not replace the page content with a framework.
- **Why did the byte count grow?** Consistent indentation and formatting use extra whitespace. The files are more readable, not compressed.
- **What is still intentionally complex?** The cart, filters, theme persistence, and trip-builder recommendations support real interactions and were kept rather than removed just to shorten the code.

## AI assistance

AI assistance was used for the authorized formatting and small, targeted simplifications, and for browser regression checks and packaging. The original design, copy, assets, and student contributions were preserved. Team members should review the source and verify that they can explain the parts they present.
