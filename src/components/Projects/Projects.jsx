import { useState } from "react";
import projects from "../../data/projects";
import "./Projects.css";

const featuredProjects = projects.filter((p) => p.featured);
const moreProjects = projects.filter((p) => !p.featured);

function ProjectCard({ project, index, animate = true }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`projects__card ${animate ? "reveal" : ""} ${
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
        <div className="projects__card-badges">
          <span className="projects__category">{project.category}</span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="projects__github-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>

      <div className="projects__card-info">
        <h3 className="projects__card-title">{project.title}</h3>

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

        {expanded && (
          <>
            <div className="projects__section">
              <h4 className="projects__section-label">Objective</h4>
              <p className="projects__section-text">{project.objective}</p>
            </div>

            <div className="projects__section">
              <h4 className="projects__section-label">Strategy</h4>
              <p className="projects__section-text">{project.strategy}</p>
            </div>
          </>
        )}

        <button
          className="projects__toggle"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Show more"}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <div className="projects__tech-stack">
          {project.technologies.map((tech, idx) => (
            <span key={idx} className="projects__tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="code-tag">// my work</span>
          <h2 className="section-title">
            Academic <span className="accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of academic projects that showcase my skills across different domains.
          </p>
        </div>

        <div className="projects__list">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <div className="projects__more">
            <button
              className="projects__more-toggle"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Hide" : "More Projects"}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: showMore ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showMore && (
              <div className="projects__list">
                {moreProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    animate={false}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
