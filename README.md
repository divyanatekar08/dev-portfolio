<div align="center">

<p><a href="https://divya-natekar-portfolio.vercel.app"><img src="docs/banner.svg" alt="Divya Natekar, AI Engineer. I build LLM agents, ranking systems and the evaluation pipelines that keep them honest." width="100%"></a></p>

[![Visit the live site](https://img.shields.io/badge/Visit_the_live_site-2A2766?style=for-the-badge&logo=vercel&logoColor=white)](https://divya-natekar-portfolio.vercel.app) [![Read my resume](https://img.shields.io/badge/Read_my_resume-087A74?style=for-the-badge)](https://divya-natekar-portfolio.vercel.app/Divya_Natekar_Resume.pdf) [![LinkedIn](https://img.shields.io/badge/LinkedIn-7C6CC8?style=for-the-badge)](https://www.linkedin.com/in/divya-yeshwant-natekar/)

This is the source code of my portfolio site.

</div>

<br>

## The idea

I work with language models and with 3D scans of cities, so the site is built around a LiDAR scan. A small city block turns slowly behind the page, coloured by height like an elevation plot. As you scroll, the view tips from street level to plan view and fades back so the text stays easy to read.

<br>

<a href="https://divya-natekar-portfolio.vercel.app"><img src="docs/preview.svg" alt="The home page on a laptop and on a phone: name, short introduction and photo beside a point cloud of a city block" width="100%"></a>

<br>

<p align="center">
  <img src="docs/work.svg" alt="Work section with filters and project cards" width="49%">
  <img src="docs/experience.svg" alt="Experience section as a colour-coded timeline" width="49%">
</p>
<p align="center">
  <img src="docs/skills.svg" alt="Skills section with frosted glass panels" width="49%">
  <img src="docs/education.svg" alt="Education section with award badges" width="49%">
</p>

<br>

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/icon-scan.svg" alt="" width="44"><br>
      <b>A point cloud written from scratch</b><br>
      Scan rings, buildings and trees are generated in code and drawn on a 2D canvas, with no 3D library. It stays still for visitors who prefer reduced motion.
    </td>
    <td width="50%" valign="top">
      <img src="docs/icon-glass.svg" alt="" width="44"><br>
      <b>Frosted glass over the scan</b><br>
      Panels blur the points behind them, so the scan stays visible across the page.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/icon-phone.svg" alt="" width="44"><br>
      <b>Made for phones too</b><br>
      On small screens the photo comes forward, the points soften around it and the filters slide sideways.
    </td>
    <td valign="top">
      <img src="docs/icon-file.svg" alt="" width="44"><br>
      <b>All content in one file</b><br>
      Projects, experience and skills live in <a href="src/data.js"><code>src/data.js</code></a>, apart from the layout.
    </td>
  </tr>
</table>

<br>

## Projects on the site

<table>
  <tr>
    <td width="34%"><img src="docs/project-homie.svg" alt="A living room furnished with a mustard sofa" width="100%"></td>
    <td width="66%">
      <b>Homie AI</b><br>
      <sub>1st place · PM Accelerator Cohort 11</sub><br><br>
      A 6-step AI furniture-shopping assistant.<br><br>
      <sub>Code under company NDA</sub>
    </td>
  </tr>
  <tr>
    <td width="34%"><img src="docs/project-village.svg" alt="Your Village home screen" width="100%"></td>
    <td width="66%">
      <b>Your Village</b><br>
      <sub>Lead engineer · PM Accelerator</sub><br><br>
      An AI relationship manager that turns voice memos into contacts, commitments and dates.<br><br>
      <sub>Code under company NDA</sub>
    </td>
  </tr>
  <tr>
    <td width="34%"><img src="docs/project-tom.svg" alt="Map of New York City from the project" width="100%"></td>
    <td width="66%">
      <b>Thinking on the Move</b><br>
      <sub>NYU CUSP capstone · Downtown Brooklyn Partnership</sub><br><br>
      An LLM agent-based simulation of urban consumption choices.<br><br>
      <sub>Code under company NDA</sub>
    </td>
  </tr>
  <tr>
    <td width="34%"><img src="docs/project-lidar.svg" alt="Point cloud of a Brooklyn intersection" width="100%"></td>
    <td width="66%">
      <b>Transient Object Removal in Urban LiDAR</b><br>
      <sub>NYU CUSP research · Experiential Learning Scholarship</sub><br><br>
      Keeping buildings and removing pedestrians and vehicles from a 3D street scan.<br><br>
      <a href="https://github.com/divyanatekar08/lidar-point-cloud"><b>View the repository →</b></a>
    </td>
  </tr>
  <tr>
    <td width="34%"><img src="docs/project-wildfire.svg" alt="Satellite tiles labelled fire and normal" width="100%"></td>
    <td width="66%">
      <b>Wildfire Detection from Satellite Imagery</b><br><br>
      Classifying Sentinel-2 tiles: 91% accuracy and 0.97 AUC on held-out tiles.<br><br>
      <a href="https://github.com/divyanatekar08/sentinel2-firms-lora-wildfire-detection"><b>View the repository →</b></a>
    </td>
  </tr>
</table>

<br>

## Built with

<div align="center">

[![React 19](https://img.shields.io/badge/React_19-4A4FA3?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/) [![Vite 8](https://img.shields.io/badge/Vite_8-7C6CC8?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/) [![Plain CSS](https://img.shields.io/badge/Plain_CSS-21918C?style=for-the-badge)](src/index.css) [![Canvas 2D](https://img.shields.io/badge/Canvas_2D-3F9A49?style=for-the-badge)](src/components/PointCloud.jsx) [![Geist](https://img.shields.io/badge/Geist-B08F00?style=for-the-badge)](https://github.com/vercel/geist-font) [![Vercel](https://img.shields.io/badge/Vercel-2A2766?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

Only two runtime dependencies: React and React DOM. Linted with oxlint, hosted on Vercel.

</div>

<br>

## Run it locally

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
├── docs/                       # images for this README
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

<br>

## Credits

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

<br>

## License

| What | Terms |
|---|---|
| **Source code** | [MIT License](LICENSE), © 2026 Divya Natekar. You are welcome to learn from it or build on it, as long as you keep the copyright notice |
| **My photo, resume and written text** | © 2026 Divya Natekar, all rights reserved. Please replace them with your own |
| **Homie AI, Your Village and Thinking on the Move images** | From team projects, shown as part of my portfolio. Not covered by the MIT License and not for reuse |
| **Everything under Credits** | Belongs to its authors, under the terms listed there |

<br>

<img src="docs/footer.svg" alt="" width="100%">

<div align="center">

**Open to AI Engineer and ML Engineer roles**

[Portfolio](https://divya-natekar-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/divya-yeshwant-natekar/) · [GitHub](https://github.com/divyanatekar08) · [dyn2009@nyu.edu](mailto:dyn2009@nyu.edu)

</div>
