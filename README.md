# Saurabh Ingale — Space Portfolio

A responsive, space-themed developer portfolio built as a lightweight static website, with an interactive Three.js hero scene and project details sourced from public GitHub repositories.

**Live source:** [github.com/saurabh224s/3d-website-](https://github.com/saurabh224s/3d-website-)
**GitHub profile:** [@saurabh224s](https://github.com/saurabh224s)

## Features

- Dark cosmic visual system with subtle stars, orbital geometry and a 3D planet.
- Responsive hero, navigation and mobile menu.
- About, journey, skills, selected projects and contact sections.
- Scroll-aware navigation and reveal transitions.
- Reduced-motion support, keyboard-friendly links and semantic landmarks.
- Graceful fallback when WebGL is unavailable.
- No build step, package installation or API keys required.

## Tech

- HTML5 and CSS
- Vanilla JavaScript (ES modules)
- Three.js 0.165 loaded from jsDelivr
- Google Fonts (Manrope and DM Mono)

## Run locally

The site uses ES modules, so serve the repository over HTTP rather than opening index.html directly.

Python:

```bash
python -m http.server 8000
```

Node (if you already have a static server available):

```bash
npx serve .
```

Open [http://localhost:8000](http://localhost:8000).

## Deploy

This is a static site. The publish directory is the repository root.

### Netlify

1. Import this GitHub repository in Netlify.
2. Set **Build command** to empty (or leave the build command unset).
3. Set **Publish directory** to `.`.
4. Deploy. No environment variables are required.

### Vercel

1. Import the repository in Vercel.
2. Select **Other** as the framework preset.
3. Leave the build command and output directory empty/default, or use the repository root as the output directory.
4. Deploy.

### GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish.

## Project links

The portfolio links to public repositories and live destinations that were present in their project documentation at the time of this update:

- **SpaceApp** — [repository](https://github.com/saurabh224s/spaceapp) · [interactive demo](https://spaceapp.dev/spaceappmock/)
- **HELPDESK.AI** — [repository](https://github.com/saurabh224s/HELPDESK.AI) · [application](https://helpdeskaiv1.vercel.app/)
- **SearchBrief AI** — [repository](https://github.com/saurabh224s/searchbrief-ai)
- **AgentOrchestration** — [repository](https://github.com/saurabh224s/AgentOrchestration)
- **DevConnect** — [repository](https://github.com/saurabh224s/devconnect) (planning / initial setup; described as proposed work in its README)

Project status is intentionally not overstated. Where a repository does not document a live deployment, the portfolio links to its source instead.

## Repository structure

```text
.
├── index.html             # Portfolio page
├── styles.css             # Responsive visual system and layouts
├── src/
│   ├── portfolio.js       # New portfolio interactions and Three.js scene
│   ├── main.js            # Original interactive 3D bookshelf application
│   ├── audio.js           # Original bookshelf audio helpers
│   └── sheet.js           # Original Google Sheets data loader
├── config.js              # Original bookshelf configuration
└── data/
    ├── Books.csv          # Original bookshelf sample data
    └── Colours.csv       # Original bookshelf palette data
```

The original bookshelf implementation and its data/configuration files are retained in the repository for reference; the portfolio is now the root entry point.

## Verification

- No package manager or compilation step is required.
- Serve the root directory over HTTP to exercise ES modules.
- Check the browser console and network panel for external CDN/font availability.
- Test the navigation at desktop and mobile widths, project destinations, and the WebGL fallback.
- The 3D hero requires WebGL and a connection to the Three.js CDN. The rest of the portfolio remains semantic HTML/CSS.

## Customization

- Edit the project cards in index.html when repository details or live demos change.
- Adjust colors, spacing and breakpoints in styles.css.
- Adjust the 3D scene, motion and navigation behavior in src/portfolio.js.

## License

No new license is asserted by this redesign. Keep the repository's existing licensing terms, if any, and add a license file only after confirming the intended reuse terms.
