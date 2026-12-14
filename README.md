# Saurabh Ingale — Design & Engineering

Build 11 recreates the visual language and interaction patterns of the supplied haoqi.design reference while retaining Saurabh's identity, original project descriptions and destination links.

## Reference study
The reference was reviewed through its published page, project links, and third-party design captures. The recreation follows the documented composition: a pale blue grid hero with glossy 3D-style lettering and small telemetry, concise systems-minded introduction, asymmetric project artwork, a dark radial statement section, and a pastel closing invitation. The live reference is heavily client-rendered, so exact source styles and original proprietary assets were not available to copy. The implementation uses Saurabh's own content and custom CSS-built artwork rather than copying the reference owner's identity or project imagery.

## Features
- Responsive three-column hero metadata, grid/crosshair system, glass-style 3D wordmark and animated stickers
- Live local clock and pointer-coordinate readout
- Functional light/dark theme toggle and optional synthesized ambient tone
- Cursor light trail on fine pointers
- Personal intro, principles and five original portfolio projects
- Custom CSS-built project artwork; no random stock-photo thumbnails
- Dark radial manifesto, pastel contact section, scroll reveals and responsive mobile navigation
- Keyboard support, semantic sections and reduced-motion support

## Run locally
`python -m http.server 8000` then open http://localhost:8000.

## Projects
- [SpaceApp](https://github.com/saurabh224s/spaceapp) · [demo](https://spaceapp.dev/spaceappmock/)
- [HELPDESK.AI](https://github.com/saurabh224s/HELPDESK.AI) · [application](https://helpdeskaiv1.vercel.app/)
- [SearchBrief AI](https://github.com/saurabh224s/searchbrief-ai)
- [AgentOrchestration](https://github.com/saurabh224s/AgentOrchestration)
- [DevConnect](https://github.com/saurabh224s/devconnect) — early planning stage / concept.

All project links and maturity labels are preserved.

## Deployment
This is a static site. Deploy the repository root to Vercel with no build command and no output directory.
