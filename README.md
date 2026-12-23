<div align="center">

# Divya Natekar

**AI Engineer. I build LLM agents, ranking systems and the evaluation pipelines that keep them honest.**

This is the source code of my portfolio site.

[![Visit the live site](https://img.shields.io/badge/Visit_the_live_site-2A2766?style=for-the-badge&logo=vercel&logoColor=white)](https://divya-natekar-portfolio.vercel.app)

[![React 19](https://img.shields.io/badge/React_19-4A4FA3?logo=react&logoColor=white)](https://react.dev/) [![Vite 8](https://img.shields.io/badge/Vite_8-7C6CC8?logo=vite&logoColor=white)](https://vite.dev/) [![Hand-written CSS](https://img.shields.io/badge/CSS-hand--written-21918C)](src/index.css) [![Code license: MIT](https://img.shields.io/badge/Code-MIT-3F9A49)](LICENSE)

<br>

<a href="https://divya-natekar-portfolio.vercel.app"><img src="docs/screenshot.jpg" alt="Home page: name, short introduction and photo beside a point cloud of a city block" width="100%"></a>

</div>

<br>

## ✦ The idea

I work with language models and with 3D scans of cities, so the site is built around a LiDAR scan. A small city block turns slowly behind the page, coloured by height like an elevation plot. As you scroll, the view tips from street level to plan view and fades back so the text stays easy to read.

<table>
  <tr>
    <td width="50%"><img src="docs/work.jpg" alt="Work section with filters and project cards"></td>
    <td width="50%"><img src="docs/skills.jpg" alt="Skills section with frosted glass panels"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Work</b>, with filters by topic</sub></td>
    <td align="center"><sub><b>Skills</b>, in frosted glass panels</sub></td>
  </tr>
</table>

## ✦ Highlights

- **A point cloud written from scratch.** Scan rings, buildings and trees are generated in code and drawn on a 2D canvas, with no 3D library. It stays still for visitors who prefer reduced motion.
- **Frosted glass over the scan.** Panels blur the points behind them, so the scan stays visible across the page.
- **Made for phones too.** On small screens the photo comes forward, the points soften around it and the filters slide sideways.
- **All content in one file.** Projects, experience and skills live in [`src/data.js`](src/data.js), apart from the layout.
- **Two runtime dependencies:** React and React DOM.

## ✦ Projects on the site

| Project | What it is | Code |
|---|---|---|
| **Homie AI** | A 6-step AI furniture-shopping assistant. 1st place, PM Accelerator Cohort 11 | Company NDA |
| **Your Village** | An AI relationship manager that turns voice memos into contacts, commitments and dates | Company NDA |
| **Thinking on the Move** | An LLM agent-based simulation of urban consumption choices. NYU CUSP capstone with the Downtown Brooklyn Partnership | Company NDA |
| **Transient Object Removal in Urban LiDAR** | Keeping buildings and removing pedestrians and vehicles from a 3D street scan | [Repository](https://github.com/divyanatekar08/lidar-point-cloud) |
| **Wildfire Detection from Satellite Imagery** | Classifying Sentinel-2 tiles: 91% accuracy and 0.97 AUC on held-out tiles | [Repository](https://github.com/divyanatekar08/sentinel2-firms-lora-wildfire-detection) |

## ✦ Built with

| Area | Choice |
|---|---|
| Interface | React 19, function components and hooks |
| Build | Vite 8 |
| Styling | Plain CSS with custom properties |
| Graphics | Canvas 2D, in [`PointCloud.jsx`](src/components/PointCloud.jsx) |
| Font | [Geist](https://github.com/vercel/geist-font) |
| Linting | oxlint |
| Hosting | Vercel, published on every push to `main` |

## ✦ Run it locally

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
git clone https://github.com/divyanatekar08/dev-portfolio.git
cd dev-portfolio
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with oxlint |

<details>
<summary><b>Project structure</b></summary>

```text
dev-portfolio/
├── index.html                  # page shell, metadata and font
├── public/                     # resume PDF and favicon
├── src/
│   ├── main.jsx                # entry point
│   ├── App.jsx                 # page sections
│   ├── data.js                 # projects, experience, skills, education
│   ├── index.css               # colours, layout and glass
│   ├── components/
│   │   └── PointCloud.jsx      # the scan behind the page
│   └── assets/                 # photo and project images
├── docs/                       # screenshots for this README
├── LICENSE                     # MIT, for the code
└── THIRD_PARTY_NOTICES.md      # full credits for data, font and icons
```

</details>

<details>
<summary><b>Editing the content</b></summary>

- **Add a project:** put its image in `src/assets/projects/`, import it at the top of `src/data.js` and add an entry to `projects`.
- **Update the resume:** replace `public/Divya_Natekar_Resume.pdf`.
- **Change the colours:** edit the custom properties at the top of `src/index.css`.

</details>

## ✦ Credits

Thank you to the people whose work appears on this site.

| Author | Work | Terms |
|---|---|---|
| **[Vũ Võ](https://sketchfab.com/vuvo)** | [Laser scan of Jay St / Willoughby St in Brooklyn](https://sketchfab.com/3d-models/jay-st-willoughby-st-in-brooklyn-b91817d516da42f08ef757b90940f6c6), which I processed and plotted for the LiDAR project images | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| **[OpenStreetMap](https://www.openstreetmap.org/copyright) contributors and [CARTO](https://carto.com/attributions)** | Basemap in the Thinking on the Move image | © OpenStreetMap contributors, © CARTO |
| **European Union, Copernicus programme** | Sentinel-2 images in the wildfire project | Contains modified Copernicus Sentinel data (2021) |
| **[NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/)** | Fire detections used to label the wildfire tiles | Acknowledged as the data source |
| **The Geist Project Authors** | [Geist](https://github.com/vercel/geist-font) typeface | SIL Open Font License 1.1 |
| **The Bootstrap Authors** | GitHub, LinkedIn, box and award icons, from [Bootstrap Icons](https://github.com/twbs/icons) | MIT License |

Full notices are in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

## ✦ License

| What | Terms |
|---|---|
| **Source code** | [MIT License](LICENSE), © 2026 Divya Natekar. You are welcome to learn from it or build on it, as long as you keep the copyright notice |
| **My photo, resume and written text** | © 2026 Divya Natekar, all rights reserved. Please replace them with your own |
| **Homie AI, Your Village and Thinking on the Move images** | From team projects, shown as part of my portfolio. Not covered by the MIT License and not for reuse |
| **Everything under Credits** | Belongs to its authors, under the terms listed there |

<br>

<div align="center">

**Open to AI Engineer and ML Engineer roles**

[Portfolio](https://divya-natekar-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/divya-yeshwant-natekar/) · [GitHub](https://github.com/divyanatekar08) · [dyn2009@nyu.edu](mailto:dyn2009@nyu.edu)

</div>
