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
          <p className="hero-links">
            <a className="resume" href={links.resume} {...external}>Read my resume</a>
            <a href={links.github} {...external}>GitHub</a>
            <a href={links.linkedin} {...external}>LinkedIn</a>
            <a href={`mailto:${email}`}>Email</a>
          </p>
          <p className="meta">{profile.availability}</p>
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
        <article key={p.id} id={`project-${p.id}`} className={p.lead ? 'row lead' : 'row'}>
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
                  <a key={l.href} href={l.href} {...external}>{l.label}</a>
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
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.role + job.period} className="row">
          <div className="row-side">
            <p>{job.period}</p>
            <p className="meta">{job.place}</p>
          </div>
          <div>
            <h3>{job.role}</h3>
            <p className="org">{job.org}</p>
            <ul>
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </Section>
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
    <Section id="education" title="Education">
      {education.map((e) => (
        <article key={e.degree} className="row">
          <div className="row-side">
            <p>{e.period}</p>
            {e.honor && <p className="meta">{e.honor}</p>}
          </div>
          <div>
            <h3>{e.degree}</h3>
            <p className="org">{e.school}</p>
            <p>{e.detail}</p>
            <p className="meta">{e.courses.join(', ')}</p>
          </div>
        </article>
      ))}
    </Section>
  );
}

function Contact() {
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['LinkedIn', 'divya-yeshwant-natekar', profile.links.linkedin],
    ['GitHub', 'divyanatekar08', profile.links.github],
  ];
  return (
    <Section id="contact" title="Get in touch" aside={<p className="lede">{profile.availability}. Feel free to reach out.</p>}>
      {rows.map(([label, value, href]) => (
        <div key={label} className="row compact">
          <p className="row-side">{label}</p>
          <p className="row-links">
            <a href={href} {...(href.startsWith('mailto:') ? {} : external)}>{value}</a>
          </p>
        </div>
      ))}
    </Section>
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
