import {
  profile,
  nav,
  jobs,
  projects,
  stack,
  contact,
} from "../content/portfolio";

function SectionTitle({ children }) {
  return (
    <h2>
      <span>$</span> {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <header>
        <a className="tap brand" href="#top">
          {profile.handle}
        </a>
        <nav aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} className="tap" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="top">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>
            {profile.headline.map((line, i) => (
              <span key={line}>
                {line}
                {i < profile.headline.length - 1 ? <br /> : null}
              </span>
            ))}
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="btns">
            <a className="tap btn primary" href="#projects">
              view projects →
            </a>
            <a className="tap btn" href="#contact">
              get in touch
            </a>
          </div>
        </section>

        <section id="work">
          <SectionTitle>git log --work</SectionTitle>
          {jobs.map((job) => (
            <article className="job" key={job.title}>
              <div className="when">
                {job.when}
                {job.tag ? (
                  <>
                    <br />
                    <em>{job.tag}</em>
                  </>
                ) : null}
              </div>
              <div className="what">
                <h3>{job.title}</h3>
                {job.points.length > 0 ? (
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </section>

        <section id="projects">
          <SectionTitle>ls ./projects</SectionTitle>
          {projects.map((project) => (
            <article className="card" key={project.dir}>
              <div className="meta">
                <b>{project.dir}</b>
                <span>{project.when}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.body}</p>
              <p className="tags">{project.tags}</p>
            </article>
          ))}
        </section>

        <section id="stack">
          <SectionTitle>cat stack.yml</SectionTitle>
          <div className="stack">
            {stack.map(([key, value]) => (
              <div key={key}>
                <b>{key}:</b>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <SectionTitle>./contact.sh</SectionTitle>
          <p className="big">{contact.heading}</p>
          <div className="links">
            {contact.links.map((link) => (
              <div key={link.label}>
                <span>{link.label}</span>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.text}
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>exit 0</span>
      </footer>
    </div>
  );
}
