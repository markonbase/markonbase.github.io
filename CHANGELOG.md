# Rotating selected work

- Homepage shows one randomly chosen project per load, with a linked title, a teaser image and one sentence of context.
- Added a direct link to the full project directory.
- No changes to sidebar, full project index, project pages or original media.

Validation: all three selection outcomes tested at four viewport widths in Chromium, plus no-JavaScript fallback. All other HTML pages, existing scripts and media are byte-identical to the previous version. Live hosted refresh and Safari were not tested.

---

# Compact index revision

- Simplified homepage and project directory to linked titles with one small teaser image each.
- Removed featured research narrative, repeated project descriptions, figure register, and duplicated link prompts from the index pages.
- Kept the original sidebar, mobile navigation, and all detailed project and presentation pages unchanged.
- Created three lightweight JPEG teaser derivatives from existing research images; all original assets preserved.

Validation: 171 local references checked without missing targets. Eight Chromium renders of the two revised index pages (1440, 768, 390, 320 px); no overflow or broken image decodes. Mobile menu tested. Four detail HTML files and every original image/PDF verified byte-identical. Live navigation and Safari not tested.

---

# Website refactor

## Organization

- Started from the uploaded repository ZIP. Removed archive-only `__MACOSX` metadata.
- Organized the 13 supplied binary assets into image categories and a documents folder. All 13 were verified byte-for-byte against the original files.
- Kept the original six distinct content pages: Home, Projects, Presentations, Baseball, Rideshare overview, and Rideshare technical walkthrough.
- The original baseball HTML files were byte-identical. The selected rideshare overview is the `-simple` version already linked on the Projects page; the selected technical page is its existing working counterpart. The `-technical-contact` version differed only in two broken back links. Replaced duplicate content with redirects, including the otherwise missing `-clean-metrics-below-image` URL.
- Moved embedded styling into one shared and six page-specific CSS files. Removed obsolete root `style.css`, redundant shell rules, and selectors referring to unused classes in the retained pages. Kept page-specific visual styles and the original mathematical content.
- Consolidated page scripts into one shared menu/year script. Kept MathJax configuration and redirect behavior separate.

## Navigation and content

- Fixed the Home, About, Contact, Presentations and View Projects links. Added a small home contact section using the email already on the site. Preserved portfolio wording, research results, project figures and existing poster information.
- Hid the broken Publications link, removed résumé/CV links whose files were absent, and did not fabricate the missing rideshare report. Kept the existing technical walkthrough as the detailed rideshare resource.
- Removed two entirely unfinished poster placeholder entries and bracketed placeholder text; added brief descriptions based only on the existing poster topic and page purpose. Corrected the typo “Summity” and provided direct links to the supplied poster PDF and image.
- Unified the mobile navigation drawer across all pages. Added keyboard Escape support, focus handling, visible focus indicators, a skip link, reduced-motion support, and a no-JavaScript visible navigation fallback. Retained light/dark themes, with adjusted light-mode accent contrast.
- Removed the homepage's JavaScript error caused by a missing year element, and added a consistent footer.

## Validation

- Static check: 13 HTML files (6 content pages and 7 redirects); 127 local href/src references resolved, including fragment targets; no duplicate IDs or missing image alt attributes found.
- Parsed all CSS files for syntax errors and checked all JavaScript files using `node --check`.
- Confirmed all 13 source images/PDFs match their originals using SHA-256.
- Rendered the six content pages in Chromium at 1440 × 900 and 390 × 844, in both light and dark modes, using an in-memory version of the HTML with local CSS, scripts and images embedded for testing. All 24 configurations passed image decode, JavaScript runtime error, and horizontal overflow checks. Mobile drawer opening/closing and Escape were checked.
- Direct file/HTTP browser navigation was restricted in the test environment. The in-memory render test is not a full hosted end-to-end test. Redirect destinations were statically verified, but actual hosted redirect behavior and CDN MathJax loading were not tested. External links and browser-specific differences beyond Chromium were not independently verified. Recheck them after deployment.

## Hybrid design refinement

- Replaced the prototype comparison interface with a single persistent sidebar inspired by 04 and 05, current-page indicators and a responsive mobile disclosure.
- Added a research-led homepage, compact project index, and register of existing scientific figures.
- Adopted warm paper tones, muted evergreen links, serif display typography and the original mountain logo.
- Preserved the six main pages, existing nested URLs, seven legacy redirects, project narratives, all supplied images and the poster PDF.
- Updated README and shared styles for the new structure. See README for validation limits.

## Navigation and editorial polish

- Removed the technical walkthrough from every sidebar and placed its sole entry below the rideshare introduction. Kept a contextual back link on the technical article.
- Removed duplicate contact, project-return and poster links; kept the single PDF link, actual poster image, existing Retrosheet source and homepage View all work link.
- Removed contents bars from both shorter project pages; made the longer technical contents collapsible.
- Replaced repeated numbered section labels and lengthy headings with concise headings, carrying substantive statements into prose. Removed redundant rhetorical subtitles, the baseball illustrative (non-measured) hero bar, sidebar discipline list and repeated footer biography. Homepage branding is logo-only.
- Reduced article spacing, added consistent copyright footers and a favicon using the existing logo; preserved figures, math, data, original assets and legacy page redirects.
- Validated 146 local references and 30 embedded Chromium page renders at five widths, mobile navigation, contents disclosure and all three homepage rotation options. Live click-through and external resources not tested.
