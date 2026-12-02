# Mark Hernandez — Academic website

Refined hybrid of the Independent Index (04) and Survey & Systems (05) designs, with editorial typography and the existing mountain mark. This is a standalone static website, ready for local review; nothing has been deployed or changed in the original repository.

## Preview

Extract the ZIP and open `index.html` in a browser. For a preview closer to GitHub Pages, open Terminal in the extracted directory and run `python3 -m http.server 8000`, then visit `http://localhost:8000/`. The technical walkthrough uses MathJax from jsDelivr, as before, so an internet connection is needed to typeset the equations.

## Structure

- `index.html` — homepage, about and contact anchors, one randomly selected work with a teaser image and a short description.
- `projects.html` — complete research and project index.
- `presentations.html` — original research poster and PDF.
- `projects/rideshare/index.html` — rideshare project narrative.
- `projects/rideshare/technical.html` — mathematical and technical walkthrough.
- `projects/baseball/index.html` — baseball project narrative.
- `assets/css/main.css` — shared hybrid design, typography, navigation, responsive rules.
- `assets/css/prototype.css` — shared article layout and component styles.
- `assets/css/{baseball,rideshare,rideshare-technical}.css` — project-specific diagrams and layout styles.
- `assets/js/selected-work.js` — chooses one homepage project uniformly at random on every load; the same project can appear twice in a row. Without JavaScript, the first entry is shown.
- `assets/js/main.js` — compact mobile navigation and copyright year; navigation remains visible if JS is unavailable.
- `assets/js/mathjax-config.js` — existing equation configuration.
- `assets/js/redirect.js` and seven `project-*.html` pages — compatibility redirects from previous URLs.
- `assets/images/` and `assets/documents/` — all original supplied images and PDF, unchanged.

## Editing and adding content

To change the palette or sidebar, edit the variables and rules in `assets/css/main.css`. Global navigation is repeated in each of the six main HTML pages deliberately, so no build process or runtime framework is required. Edit each sidebar's `nav-panel` when adding a global link; set `aria-current="page"` only on the current destination.

For a new project, copy an existing project page into `projects/<project-name>/index.html`, update title, text, figures and navigation. Place figures in `assets/images/<project-name>/`, and use relative paths (`../../assets/...` from the nested page). Add a new linked teaser row to `projects.html`. Store small derivative images in `assets/images/teasers/`; keep full figures on the project pages. To include a new project in the homepage rotation, copy a row inside `#selected-work` in `index.html`, keep the `hidden` attribute on every row except the first, and update its link, teaser image, title and one-sentence description. The script automatically includes new rows in the rotation. For presentations, copy the existing poster structure and use actual presentation files in `assets/documents/`. No invented publications or CV content is included.

## Publishing after approval

The ZIP contains the repository contents at its root, including `.nojekyll` and `.gitignore`. Keep a backup or create a branch first. Replace the tracked website files in your existing GitHub Pages clone with the extracted contents, retaining the existing `.git` directory. Review with `git status`, commit and push to the branch configured for Pages. Verify live links and the technical equations after publishing. No GitHub deployment has been attempted here.

## Validation and limitations

- Previous hybrid validation is recorded below; see CHANGELOG.md for the compact-index revision checks.
- All supplied original PNGs and PDF verified byte-for-byte against the source.
- Six content pages rendered at 1440, 768 and 390 pixel viewport widths (18 tests), with no horizontal document overflow or broken image decodes.
- Mobile menu open/close and Escape tested in Chromium with local assets and JavaScript embedded in the test document.
- Browser policy prevented direct file navigation, so live click-through, actual redirect execution, Safari behavior, external links, MathJax CDN and PDF opening were not verified. Local targets and anchors were checked statically. No formal accessibility audit or performance benchmark was performed.
- The supplied refactored repository did not contain actual CV, résumé or publication files. No placeholders were created for them. Existing legacy HTML URLs remain; direct asset paths are those from the supplied refactored repository.

## Polished navigation and article layout

The homepage has the logo alone in the sidebar; the name and academic description appear in its main content. Other pages retain the name and role. The sidebar is the single persistent location for GitHub and email. The old #contact anchor points to those links and opens the menu on mobile. The project index links only to project overviews; the rideshare overview has a single technical walkthrough link directly below its introduction. The technical walkthrough has a collapsed Contents disclosure. The presentation has one PDF link, and the original image is embedded. Copyright is the only footer content. All previous redirect pages remain unchanged.

This revision was checked at 1440, 1024, 768, 390 and 320 pixels in Chromium with local CSS, scripts and images embedded for testing (30 page renders). All 146 local references resolved; original images and PDF matched the preceding archive byte-for-byte. The mobile menu, technical contents disclosure and homepage rotation were tested. Browser policy blocked file navigation, and the external MathJax CDN was excluded from render tests; live navigation, deployment, Safari, external links and PDF viewing remain unverified.
