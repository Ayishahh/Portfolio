import projects from "../../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="code-tag">// my work</span>
          <h2 className="section-title">
            Featured <span className="accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world solutions I've built to help businesses solve problems
            and grow.
          </p>
        </div>

        <div className="projects__list">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`projects__card reveal ${
                index % 2 !== 0 ? "projects__card--reverse" : ""
              }`}
            >
              <div className="projects__card-visual">
                {project.image ? (
                  <div className="projects__card-mockup">
                    <div className="projects__mockup-bar">
                      <span className="projects__mockup-dot" />
                      <span className="projects__mockup-dot" />
                      <span className="projects__mockup-dot" />
                    </div>
                    <div className="projects__mockup-img-wrap">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="projects__mockup-img"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="projects__card-mockup">
                    <div className="projects__mockup-bar">
                      <span className="projects__mockup-dot" />
                      <span className="projects__mockup-dot" />
                      <span className="projects__mockup-dot" />
                    </div>
                    <div className="projects__mockup-body">
                      <span className="projects__mockup-title">
                        {project.title}
                      </span>
                      <div className="projects__mockup-lines">
                        <span className="projects__mockup-line" style={{ width: "80%" }} />
                        <span className="projects__mockup-line" style={{ width: "60%" }} />
                        <span className="projects__mockup-line" style={{ width: "90%" }} />
                        <span className="projects__mockup-line" style={{ width: "45%" }} />
                      </div>
                    </div>
                  </div>
                )}
                <span className="projects__category">{project.category}</span>
              </div>

              <div className="projects__card-info">
                <h3 className="projects__card-title">{project.title}</h3>

                <div className="projects__section">
                  <h4 className="projects__section-label">Objective</h4>
                  <p className="projects__section-text">{project.objective}</p>
                </div>

                <div className="projects__section">
                  <h4 className="projects__section-label">Strategy</h4>
                  <p className="projects__section-text">{project.strategy}</p>
                </div>

                <div className="projects__results">
                  <h4 className="projects__section-label">Key Results</h4>
                  <ul className="projects__results-list">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="projects__result-item">
                        <span className="projects__result-check">✓</span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="projects__tech-stack">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="projects__tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
