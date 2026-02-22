const projects = [
  {
    title: 'Personal Brand Website',
    description:
      'Designed and developed a fast, responsive portfolio to showcase projects, services, and contact options.',
    tech: ['React', 'Vite', 'CSS'],
    link: '#'
  },
  {
    title: 'Task Management Dashboard',
    description:
      'Built a dashboard with task filtering, status updates, and persistent local data for daily workflow tracking.',
    tech: ['React', 'Context API', 'LocalStorage'],
    link: '#'
  },
  {
    title: 'Weather Insights App',
    description:
      'Implemented a weather interface with search, forecast cards, and location-based conditions from a public API.',
    tech: ['React', 'REST API', 'Responsive UI'],
    link: '#'
  }
];

const skills = ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'Responsive Design'];

export default function PortfolioPage() {
  const year = new Date().getFullYear();

  return (
    <div className="page-shell">
      <header className="hero" id="home">
        <nav className="top-nav" aria-label="Primary">
          <span className="brand">MyPortfolio</span>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Frontend Developer</p>
          <h1>Hi, I&apos;m Your Name.</h1>
          <p className="subtitle">
            I create clean and modern web experiences focused on usability, performance, and
            visual polish.
          </p>
          <div className="cta-group">
            <a className="btn primary" href="#projects">
              View Projects
            </a>
            <a className="btn ghost" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
      </header>

      <main className="portfolio-page">
        <section id="about" className="card">
          <h2>About Me</h2>
          <p>
            I&apos;m a frontend-focused developer building responsive interfaces with React. I enjoy
            turning ideas into accessible and maintainable products that users love.
          </p>
          <ul className="pill-list" aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section id="projects" className="card">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <p>Some projects that represent my current work and learning journey.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={project.link} className="project-link" aria-label={`Open ${project.title}`}>
                  View details →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="card contact-card">
          <h2>Contact</h2>
          <p>If you&apos;d like to work together, feel free to reach out.</p>
          <p>
            Email: <a href="mailto:youremail@example.com">youremail@example.com</a>
          </p>
          <p>
            LinkedIn: <a href="#">linkedin.com/in/yourname</a>
          </p>
        </section>
      </main>

      <footer className="footer">© {year} Your Name. All rights reserved.</footer>
    </div>
  );
}
