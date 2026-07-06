import { NavLink, Route, Routes, useSearchParams } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { profile, projectCategories, projects } from './data'

function Layout({ children }) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">RG</span>
          <span>
            <strong>{profile.name}</strong>
            <small>Projects + Resume</small>
          </span>
        </NavLink>
        <nav className="navlinks" aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}

function HomePage() {
  return (
    <Layout>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Product-minded engineering</p>
          <h1>{profile.title} building thoughtful software for real teams.</h1>
          <p className="lede">{profile.summary}</p>
          <p className="supporting">{profile.intro}</p>
          <div className="cta-row">
            <NavLink className="button primary" to="/projects">
              View Projects
            </NavLink>
            <a className="button secondary" href={profile.resumePath} target="_blank" rel="noreferrer">
              Open Resume
            </a>
          </div>
        </div>
        <aside className="hero-panel">
          <p className="panel-label">Based on LinkedIn + resume highlights</p>
          <h2>{profile.name}</h2>
          <p>{profile.location}</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="stat-grid">
            {profile.stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="section-grid">
        <div className="section-card spotlight">
          <p className="eyebrow">Featured Project</p>
          <h2>Interactive historical storytelling</h2>
          <p>
            The current featured build, <strong>{projects[0].title}</strong>, blends research, interface
            design, and educational framing into a focused web experience.
          </p>
          <a className="inline-link" href={projects[0].link} target="_blank" rel="noreferrer">
            Visit the live project
          </a>
        </div>
        <div className="section-card">
          <p className="eyebrow">Core Skills</p>
          <div className="pill-grid">
            {profile.skills.map((skill) => (
              <span key={skill} className="pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section">
        <div className="resume-heading">
          <p className="eyebrow">Resume Highlights</p>
          <h2>Experience across enterprise platforms and modern frontends.</h2>
        </div>
        <div className="timeline">
          {profile.experience.map((item) => (
            <article className="timeline-card" key={`${item.company}-${item.period}`}>
              <div className="timeline-meta">
                <span>{item.period}</span>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid lower-grid">
        <div className="section-card">
          <p className="eyebrow">Education</p>
          <ul className="plain-list">
            {profile.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="section-card">
          <p className="eyebrow">Certifications</p>
          <ul className="plain-list">
            {profile.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  )
}

function ProjectsPage() {
  const [searchParams] = useSearchParams()
  const activeFilter = searchParams.get('filter') || 'All'
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter))

  return (
    <Layout>
      <section className="projects-hero">
        <p className="eyebrow">Project Archive</p>
        <h1>Selected work spanning educational experiences, web apps, and future AI builds.</h1>
        <p className="supporting">
          Filters are ready for growth, so new categories can be added as the portfolio expands.
        </p>
      </section>

      <section className="filters" aria-label="Project filters">
        {projectCategories.map((category) => {
          const isActive = category === activeFilter

          return (
            <NavLink
              key={category}
              className={`filter-chip ${isActive ? 'active' : ''}`}
              to={category === 'All' ? '/projects' : `/projects?filter=${encodeURIComponent(category)}`}
            >
              {category}
            </NavLink>
          )
        })}
      </section>

      <section className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.slug}>
            <img src={project.image} alt={`${project.title} preview`} />
            <div className="project-content">
              <div className="project-topline">
                <div className="project-tags">
                  {project.categories.map((category) => (
                    <span key={category}>{category}</span>
                  ))}
                </div>
                <strong>{project.year}</strong>
              </div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="stack-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a className="button primary project-link" href={project.link} target="_blank" rel="noreferrer">
                Open Project
              </a>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  )
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
      <Analytics />
    </>
  )
}
