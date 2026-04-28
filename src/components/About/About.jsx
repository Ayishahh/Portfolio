import personal from "../../data/personal";
import skills from "../../data/skills";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header reveal">
          <span className="code-tag">// about me</span>
          <h2 className="section-title">
            Get to Know <span className="accent">Me</span>
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__text reveal-left">
            <p className="about__intro">{personal.about.intro}</p>

            <div className="about__courses">
              <h3 className="about__courses-title">Relevant Coursework</h3>
              <div className="about__courses-list">
                {personal.about.courses.map((course, idx) => (
                  <span key={idx} className="about__course-pill">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div className="about__strengths">
              <h3 className="about__strengths-title">Core Strengths</h3>
              <ul className="about__strengths-list">
                {personal.about.strengths.map((strength, index) => (
                  <li key={index} className="about__strength-item">
                    <span className="about__strength-bullet">▹</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about__skills reveal-right">
            <h3 className="about__skills-heading">Technical Proficiency</h3>
            <div className="about__skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="about__skill">
                  <div className="about__skill-header">
                    <span className="about__skill-name">{skill.name}</span>
                    <span className="about__skill-pct">{skill.level}%</span>
                  </div>
                  <div className="about__skill-track">
                    <div
                      className="about__skill-fill"
                      style={{ "--fill-width": `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
