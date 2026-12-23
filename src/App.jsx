import { useState } from 'react';
import profilePic from './assets/my-picture.jpg';
import PointCloud from './components/PointCloud.jsx';
import { profile, projects, filters, experience, skills, education } from './data.js';

const YEAR = new Date().getFullYear();

const NAV = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

// GitHub, LinkedIn, 3D model and Award: Bootstrap Icons (MIT), see THIRD_PARTY_NOTICES.md
const ICONS = {
  GitHub: (
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
  ),
  LinkedIn: (
    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
  ),
  '3D model': (
    <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5 8 5.961 14.154 3.5zM15 4.239l-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z" />
  ),
  Award: (
    <>
      <path d="m8 0 1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864z" />
      <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1z" />
    </>
  ),
  Email: (
    <path d="M1.5 3.5h13v9h-13zM1.8 3.9 8 8.8l6.2-4.9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  ),
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">{ICONS[name]}</svg>
  );
}

function IconLink({ label, href }) {
  return (
    <a className="icon-link glass" href={href} aria-label={label} title={label} {...(href.startsWith('mailto:') ? {} : external)}>
      <Icon name={label} />
    </a>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner container">
        <a className="wordmark" href="#home">Divya Natekar</a>
        <nav aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
      </div>
    </div>
  );
}

function Hero() {
  const { links, email } = profile;
  return (
    <header id="home" className="hero container">
      <div className="hero-main">
        <div className="hero-text">
          <h1>{profile.name}</h1>
          <p className="tagline">{profile.role}. {profile.tagline}</p>
          <p className="meta">{profile.availability}</p>
          <div className="hero-links">
            <a className="resume" href={links.resume} {...external}>Read my resume</a>
            <IconLink label="GitHub" href={links.github} />
            <IconLink label="LinkedIn" href={links.linkedin} />
            <IconLink label="Email" href={`mailto:${email}`} />
          </div>
        </div>
        <div className="hero-photo glass">
          <img src={profilePic} alt="Divya Natekar" />
        </div>
      </div>
      <dl className="results glass">
        {profile.results.map((r) => (
          <div key={r.value}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

// Every section below the hero is a list of rows on the same two columns:
// a picture, date or label on the left, the text on the right.
function Section({ id, title, children, aside }) {
  return (
    <section id={id} className="section container">
      <h2>{title}</h2>
      {aside}
      <div className="rows">{children}</div>
    </section>
  );
}

function Work() {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? projects : projects.filter((p) => p.categories.includes(active));
  const tabs = (
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map((f) => (
        <button key={f.key} className={active === f.key ? 'active' : ''} aria-pressed={active === f.key} onClick={() => setActive(f.key)}>
          {f.label}
        </button>
      ))}
    </div>
  );
  return (
    <Section id="work" title="Work" aside={tabs}>
      {shown.map((p) => (
        <article key={p.id} id={`project-${p.id}`} className="row">
          <img className={p.fit === 'top' ? 'shot top' : 'shot'} src={p.image} alt={`${p.title}: project visual`} loading="lazy" />
          <div className="row-title">
            <h3>{p.title}</h3>
            {p.kicker && <p className="org">{p.kicker}</p>}
          </div>
          <div className="row-body">
            <p>{p.description}</p>
            <ul className="pills">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
              {p.note && <li className="note">{p.note}</li>}
            </ul>
            {p.links && (
              <p className="row-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} aria-label={`${l.label}: ${p.title}`} {...external}>
                    <Icon name={l.label} />
                    {l.label}
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      ))}
    </Section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section container">
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.role + job.period} className="stop">
            <div className="stop-when">
              <p>{job.period}</p>
              <p className="meta">{job.place}</p>
            </div>
            <article className="stop-card glass">
              <h3>{job.role}</h3>
              <p className="org">{job.org}</p>
              <ul className="points">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section container">
      <h2>Skills</h2>
      <div className="skills">
        {skills.map((s) => (
          <article key={s.group} className={`skill glass ${s.tone} ${s.size ?? ''}`}>
            <h3>{s.group}</h3>
            <ul className="pills">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section container">
      <h2>Education</h2>
      <div className="skills">
        {education.map((e) => (
          <article key={e.degree} className={`skill degree glass ${e.tone}`}>
            <p className="meta">{e.period}</p>
            <h3>{e.degree}</h3>
            <p className="org">{e.school}</p>
            <p className="degree-detail">{e.detail}</p>
            <div className="award">
              <span className="award-icon"><Icon name="Award" /></span>
              <div>
                <p className="award-title">{e.award.title}</p>
                <p className="meta">{e.award.detail}</p>
              </div>
            </div>
            <ul className="pills">
              {e.courses.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`, 'teal'],
    ['LinkedIn', 'divya-yeshwant-natekar', profile.links.linkedin, 'indigo'],
    ['GitHub', 'divyanatekar08', profile.links.github, 'lavender'],
  ];
  return (
    <section id="contact" className="section container">
      <div className="contact glass">
        <div>
          <h2>Get in touch</h2>
          <p className="lede">{profile.availability}. Feel free to reach out.</p>
          <a className="resume" href={profile.links.resume} {...external}>Read my resume</a>
        </div>
        <ul>
          {rows.map(([label, value, href, tone]) => (
            <li key={label}>
              <a className={`contact-link ${tone}`} href={href} {...(href.startsWith('mailto:') ? {} : external)}>
                <span className="contact-icon"><Icon name={label} /></span>
                <span>
                  <span className="meta">{label}</span>
                  <span className="contact-value">{value}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <PointCloud />
      <TopBar />
      <Hero />
      <main>
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="container meta">© {YEAR} Divya Natekar</footer>
    </>
  );
}
