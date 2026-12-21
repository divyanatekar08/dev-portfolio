<div align="center">

# Divya Natekar · Portfolio

**Source code for my personal portfolio site: projects, experience and research in AI engineering and 3-D spatial data.**

[![Live site](https://img.shields.io/badge/Live-divya--natekar--portfolio.vercel.app-0B1020?logo=vercel&logoColor=white)](https://divya-natekar-portfolio.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

[![Screenshot of the portfolio home page](docs/screenshot.jpg)](https://divya-natekar-portfolio.vercel.app)

## Features

- **Single-page layout** with sections for Home, Featured work, Projects, Experience, Education and Contact.
- **Animated point cloud** in the hero: a small city block drawn as a turning LiDAR-style scan on an HTML canvas, written from scratch with no 3-D library. It stays still for visitors who prefer reduced motion.
- **Light and dark themes**, remembered between visits.
- **Featured work slideshow** and a **project grid** with category filters (AI & LLMs, Full Stack, Research, Spatial & 3D).
- **Content kept in one file** (`src/data.js`), so updating a project or role never means touching layout code.
- **Small footprint:** React and React DOM are the only runtime dependencies, with hand-written CSS and no UI framework.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19 (function components and hooks) |
| Build | Vite 8 |
| Styling | Plain CSS with custom properties for theming |
| Graphics | Canvas 2D API (`src/components/PointCloud.jsx`) |
| Fonts | Space Grotesk, Inter and JetBrains Mono (Google Fonts) |
| Linting | oxlint |
| Hosting | Vercel |

## How it fits together

```mermaid
flowchart LR
    subgraph SRC["Source: arrows show imports"]
        direction TB
        H["index.html"] --> MN["src/main.jsx"]
        MN --> CSS["src/index.css<br/>styles and themes"]
        MN --> APP["src/App.jsx<br/>page sections"]
        APP --> DATA["src/data.js<br/>all site content"]
        APP --> PC["src/components/PointCloud.jsx<br/>canvas animation"]
        DATA --> IMG["src/assets/projects/<br/>project images"]
    end
    GH["git push to main"] --> VC["Vercel runs<br/>npm run build (Vite)"]
    SRC -.-> VC
    VC --> DIST["dist/<br/>static HTML, JS, CSS"]
    DIST --> LIVE["divya-natekar-portfolio.vercel.app"]
```

## Project structure

```text
dev-portfolio/
├── index.html              # page shell, metadata and fonts
├── public/                 # files served as-is (resume PDF, favicon)
├── src/
│   ├── main.jsx            # entry point
│   ├── App.jsx             # page sections
│   ├── data.js             # all site content
│   ├── index.css           # styles and light/dark themes
│   ├── components/
│   │   └── PointCloud.jsx  # animated hero point cloud
│   └── assets/             # profile photo and project images
├── docs/                   # README screenshot
└── vite.config.js
```

## Getting started

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (the versions Vite 8 supports).

```bash
# Clone the repository
git clone https://github.com/divyanatekar08/dev-portfolio.git
cd dev-portfolio

# Install the dependencies
npm install

# Start the development server (http://localhost:5173)
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |

## Editing content

Text, projects, experience, skills and links live in **`src/data.js`**. To add a project, add an entry to the `projects` array, put its image in `src/assets/projects/` and import it at the top of the file. Replace `public/Divya_Natekar_Resume.pdf` to update the resume.

## Deployment

The site is hosted on [Vercel](https://vercel.com/), connected to this repository: every push to `main` builds the site with `npm run build` and publishes it to [divya-natekar-portfolio.vercel.app](https://divya-natekar-portfolio.vercel.app).

## License

The **source code** is released under the [MIT License](LICENSE). You are welcome to learn from it or use it as a starting point for your own site.

The **personal content** (photographs, resume, project images and written text) is © 2026 Divya Natekar, all rights reserved. Please replace it with your own if you reuse the code.

## Contact

**Divya Natekar** · [Portfolio](https://divya-natekar-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/divya-yeshwant-natekar/) · [GitHub](https://github.com/divyanatekar08) · [dyn2009@nyu.edu](mailto:dyn2009@nyu.edu)
