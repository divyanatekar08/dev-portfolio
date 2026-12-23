import { useEffect, useState } from 'react';
import profilePic from './assets/my-picture.jpg';
import PointCloud from './components/PointCloud.jsx';
import { profile, featured, projects, filters, experience, skills, education } from './data.js';

const YEAR = new Date().getFullYear();

const NAV = [
  ['home', 'Top'],
  ['work', 'Work'],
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
  return 'dark';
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

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner container">
        <a className="wordmark" href="#home">Divya Natekar</a>
        <nav aria-label="Sections">
          {NAV.slice(1).map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </div>
  );
}

// The colour key of a LiDAR elevation plot, used as the page's position marker.
function ElevationScale() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = 'home';
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? 'contact' : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <nav className="scale" aria-label="Page position">
      {NAV.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

function Hero() {
  const { links, email } = profile;
  return (
    <header id="home" className="hero">
      <PointCloud />
      <div className="hero-inner container">
        <div className="hero-top">
          <figure className="scan-frame">
            <img src={profilePic} alt="Divya Natekar" />
          </figure>
        </div>
        <div className="hero-title">
          <h1>{profile.name}</h1>
          <div className="hero-side">
            <p className="tagline">{profile.role}. {profile.tagline}</p>
            <p className="hero-links">
              <a className="resume" href={links.resume} target="_blank" rel="noopener noreferrer">Read my resume</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`mailto:${email}`}>Email</a>
            </p>
          </div>
        </div>
        <dl className="results">
          {profile.results.map((r) => (
            <div key={r.value}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function Cover({ item, className = '' }) {
  if (item.image) {
    return (
      <div className={`cover ${item.fit ? `cover-${item.fit}` : ''} ${className}`}>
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

function Work() {
  const [open, setOpen] = useState(featured[0].id);
  const item = featured.find((f) => f.id === open);
  return (
    <section id="work" className="section container">
      <h2>Selected work</h2>
      <div className="work">
        <div className="work-stage">
          <Cover item={item} key={item.id} />
        </div>
        <ul className="work-index">
          {featured.map((f) => (
            <li key={f.id} className={f.id === open ? 'open' : ''}>
              <button aria-expanded={f.id === open} onClick={() => setOpen(f.id)}>{f.title}</button>
              {f.id === open && (
                <div className="work-detail">
                  <p className="work-kicker">{f.kicker}</p>
                  <p>{f.description}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? projects : projects.filter((p) => p.categories.includes(active));
  return (
    <section id="projects" className="section container">
      <div className="projects-head">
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
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="stack">{p.tags.join(', ')}</p>
              <div className="project-links">
                {p.links?.map((l) => (
                  <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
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
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['LinkedIn', 'divya-yeshwant-natekar', profile.links.linkedin],
    ['GitHub', 'divyanatekar08', profile.links.github],
    ['Resume', 'PDF', profile.links.resume],
  ];
  return (
    <section id="contact" className="section contact container">
      <div>
        <h2>Get in touch</h2>
        <p className="muted contact-lead">Open to AI Engineer and ML Engineer roles. Feel free to reach out.</p>
      </div>
      <ul className="contact-rows">
        {rows.map(([label, value, href]) => (
          <li key={label}>
            <a href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
              <span>{label}</span>
              <span>{value}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="footer">© {YEAR} Divya Natekar</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <TopBar />
      <ElevationScale />
      <Hero />
      <main>
        <Work />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
