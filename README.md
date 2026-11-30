# Ojeon — Juhyeon Kim

Personal portfolio for **Juhyeon Kim (Ojeon)**, focused on digital forensics and privacy.

**Live site:** [o-jeon.github.io/ojeon.github.io](https://o-jeon.github.io/ojeon.github.io/)

## About

The site brings together Juhyeon’s background, CV, selected projects, and publications in mobile and wearable forensics, mobile application security, and privacy engineering. Published papers link directly to their DOI pages.

## Site sections

- **About** — profile, current focus, and contact links
- **CV** — education, research, experience, skills, and certification, with a PDF link
- **Projects** — selected forensic, app-security, and privacy-engineering work
- **Publications** — published papers and a manuscript in preparation

## Built with

- HTML, CSS, and vanilla JavaScript
- Google Sans Flex, self-hosted in `fonts/`
- GitHub Pages

Font license: [SIL Open Font License](fonts/OFL.txt).

## Run locally

From the repository root, start a local static server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deployment

The site is published with GitHub Pages from the `main` branch. Pushing a change to `main` triggers a Pages build and deployment.

## Repository structure

```text
.
├── assets/       # Portrait and other site assets
├── fonts/        # Google Sans Flex webfonts and license
├── index.html    # Portfolio content
├── script.js     # Theme and interface behavior
└── styles.css    # Layout, responsive styles, and typography
```
