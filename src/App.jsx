import { useEffect, useState } from 'react';
import profilePic from './assets/my-picture.jpg';
import PointCloud from './components/PointCloud.jsx';
import { profile, featured, projects, filters, experience, skills, education } from './data.js';

const YEAR = new Date().getFullYear();

const NAV = [
  ['home', 'Home'],
  ['featured', 'Featured'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);
  const dark = theme === 'dark';
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

function Navbar() {
  return (
    <div className="nav-wrap">
      <nav className="nav-pill" aria-label="Sections">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </div>
  );
}

function Hero() {
  return (
    <header id="home" className="hero">
      <PointCloud />
      <div className="hero-inner container">
        <div className="hero-text">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="tagline">{profile.tagline}</p>

          <div className="currently">
            <p className="label">
              <span className="live-dot" aria-hidden="true" /> Currently
            </p>
            <ol>
              {profile.currently.map((line, i) => (
                <li key={line}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  {line}
                </li>
              ))}
            </ol>
          </div>

          <div className="pill-row">
            <a className="pill pill-primary" href={profile.links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            <a className="pill" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="pill" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="pill" href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
        <img className="hero-photo" src={profilePic} alt="Divya Natekar" />
      </div>
    </header>
  );
}

function Cover({ item, className = '' }) {
  if (item.image) {
    return (
      <div className={`cover ${className}`}>
        <img src={item.image} alt={`${item.title}: project visual`} loading="lazy" />
      </div>
    );
  }
  const initials = item.title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div className={`cover cover-blank ${className}`} aria-hidden="true">
      <span>{initials}</span>
    </div>
  );
}

function Featured() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = featured.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(id);
  }, [paused, count]);

  const slide = featured[index];
  return (
    <section id="featured" className="section container">
      <div className="section-head">
        <h2>Featured</h2>
        <div className="carousel-arrows">
          <button onClick={() => setIndex((index - 1 + count) % count)} aria-label="Previous project">←</button>
          <button onClick={() => setIndex((index + 1) % count)} aria-label="Next project">→</button>
        </div>
      </div>
      <article
        className="feature-card"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <Cover item={slide} className="feature-cover" key={slide.id} />
        <div className="feature-body">
          <p className="mono">{slide.kicker}</p>
          <h3>{slide.title}</h3>
          <p>{slide.description}</p>
          <div className="feature-foot">
            <div className="dots" role="tablist" aria-label="Featured projects">
              {featured.map((f, i) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={f.title}
                  className={i === index ? 'dot active' : 'dot'}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <a className="text-link" href={`#project-${slide.id}`}>View details →</a>
          </div>
        </div>
      </article>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? projects : projects.filter((p) => p.categories.includes(active));
  return (
    <section id="projects" className="section container">
      <div className="section-head">
        <h2>Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.key}
              className={active === f.key ? 'filter active' : 'filter'}
              aria-pressed={active === f.key}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="masonry">
        {shown.map((p) => (
          <article key={p.id} id={`project-${p.id}`} className="project-card">
            <Cover item={p} />
            <div className="project-body">
              <p className="mono">Project · {String(projects.indexOf(p) + 1).padStart(2, '0')}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="chips">
                {p.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <div className="project-links">
                {p.links?.map((l) => (
                  <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} →
                  </a>
                ))}
                {p.note && <span className="note">{p.note}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section container">
      <div className="section-head">
        <h2>Experience</h2>
      </div>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.role + job.period} className="timeline-item">
            <div className="timeline-meta">
              <p className="mono">{job.period}</p>
              <p className="muted">{job.place}</p>
            </div>
            <div className="timeline-body">
              <h3>{job.role}</h3>
              <p className="org">{job.org}</p>
              <ul>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skill-group">
            <p className="mono">{s.group}</p>
            <div className="chips">
              {s.items.map((it) => (
                <span key={it} className="chip">{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section container">
      <div className="section-head">
        <h2>Education</h2>
      </div>
      <div className="edu-grid">
        {education.map((e) => (
          <article key={e.degree} className="edu-card">
            <p className="mono">{e.period}</p>
            <h3>{e.degree}</h3>
            <p className="org">{e.school}</p>
            <p className="muted">{e.detail}</p>
            {e.honor && <p className="honor">{e.honor}</p>}
            <div className="chips">
              {e.courses.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact container">
      <h2 className="contact-title">Get in touch</h2>
      <p className="muted contact-lead">Open to AI Engineer and ML Engineer roles. Feel free to reach out.</p>
      <div className="contact-grid">
        <a href={`mailto:${profile.email}`}>
          <span className="mono">Email</span>
          <span>{profile.email}</span>
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="mono">LinkedIn</span>
          <span>divya-yeshwant-natekar</span>
        </a>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
          <span className="mono">GitHub</span>
          <span>divyanatekar08</span>
        </a>
      </div>
      <p className="footer mono">© {YEAR} Divya Natekar</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Featured />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
