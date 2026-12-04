# Junjie Zhu — academic website

A static English academic website for [Junjie Zhu](https://junjie-zhu.github.io/), adapted from [Junxi Mu’s website](https://github.com/decodermu/decodermu.github.io).

## Pages

- `index.html`: introduction, research focus, selected work, and contact links.
- `experience.html`: education, research, and internships.
- `research.html`: research interests, the IDPFold2 preprint, and selected publications.
- `project.html`: featured and related research software.
- `project-idpfold.html`: IDPFold overview, architecture, paper, and documentation.
- `project-idpfold2.html`: IDPFold2 overview, preprint, code, checkpoints, and notebook.

## Local preview

From this directory, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. No package installation or build step is required.

## Editing

Edit the HTML files directly. Each page contains its own complete content and navigation, so the site remains readable without JavaScript. Keep shared headers and footers consistent when editing.

- `style.css` defines the shared navigation, light and dark palettes, and footer.
- `academic.css` provides the academic layout, typography, and responsive adaptations.
- `theme.js` applies a saved light/dark preference before paint, falling back to the operating system preference.
- `main.js` handles the accessible mobile menu, theme button, and footer year. Browser storage is optional.
- `assets/` contains the favicon, original SVG schematics, and the full IDPFold architecture image.
- `sitemap.xml` and `robots.txt` describe the six public pages. Update them if pages are added or renamed.

The original CV is source material and is not included in the public website. Publication counts and citation metrics are intentionally not maintained here.

## GitHub Pages

The repository root is ready to serve as a static GitHub Pages site. `.nojekyll` disables Jekyll processing. Use the root of the chosen publication branch as the Pages source, or deploy these static files with an existing Pages workflow. The local rebuild does not itself push or deploy anything.

## Attribution and sources

Design and CSS adapted from `decodermu/decodermu.github.io`, upstream commit `e808971f91eed48602b488c23cebfc7b60ae4af4`. The footer credits the original template author. The content, navigation, scripts, academic layout, and branding have been rewritten for Junjie Zhu. See [SOURCES.md](SOURCES.md) for content provenance and editorial notes.
