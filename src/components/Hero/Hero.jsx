import { useState, useEffect } from "react";
import personal from "../../data/personal";
import "./Hero.css";

const roles = [
  "Full-Stack Developer",
  "UI/UX Designer",
  "Backend Engineer",
  "AI/ML Enthusiast",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section className="hero" id="home">
      {/* Background layers */}
      <div className="hero__bg-grid" />
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />
      <div className="hero__glow hero__glow--3" />

      {/* Floating particles */}
      <div className="hero__particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="hero__particle"
            style={{
              "--x": `${Math.random() * 100}%`,
              "--y": `${Math.random() * 100}%`,
              "--size": `${Math.random() * 3 + 1}px`,
              "--duration": `${Math.random() * 15 + 10}s`,
              "--delay": `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container hero__layout">
        {/* Left — text content */}
        <div className="hero__content">
          <div className="hero__badge anim-fade-down">
            <span className="hero__badge-dot" />
            Available for work
          </div>

          <h1 className="hero__title anim-fade-up anim-delay-1">
            Hi, I'm{" "}
            <span className="hero__name">{personal.name.split(" ")[0]}</span>
          </h1>

          <div className="hero__typewriter anim-fade-up anim-delay-2">
            <span className="hero__typewriter-prefix">
              {/^[aeiou]/i.test(roles[roleIndex]) && !/^(ui|ux|eu|uni|use|one)/i.test(roles[roleIndex]) ? "An " : "A "}
            </span>
            <span className="hero__typewriter-text">
              {roles[roleIndex].slice(0, charIndex)}
              <span className="hero__cursor">|</span>
            </span>
          </div>

          <p className="hero__subtitle anim-fade-up anim-delay-3">
            {personal.valueProposition}
          </p>

          <div className="hero__actions anim-fade-up anim-delay-4"> 
            <a
              href={personal.cta.link}
              className="hero__btn hero__btn--primary"
            >
              <span className="hero__btn-bg" />
              <span className="hero__btn-text">
                {personal.cta.text}
                <span className="hero__btn-arrow">→</span>
              </span>
            </a>
            <a href="#projects" className="hero__btn hero__btn--outline">
              View Projects
            </a>
            <a href="/cv.pdf" download className="hero__btn hero__btn--outline">
              Download CV
            </a>
          </div>

          <div className="hero__stats anim-fade-up anim-delay-5">
            <div className="hero__stat">
              <span className="hero__stat-number">5+</span>
              <span className="hero__stat-label">Projects Delivered</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">3</span>
              <span className="hero__stat-label">Services Offered</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">10+</span>
              <span className="hero__stat-label">Technologies</span>
            </div>
          </div>
        </div>

        {/* Right — terminal card */}
        <div className="hero__visual anim-fade-left anim-delay-2">
          <div className="hero__terminal">
            <div className="hero__terminal-bar">
              <span className="hero__terminal-dot hero__terminal-dot--red" />
              <span className="hero__terminal-dot hero__terminal-dot--yellow" />
              <span className="hero__terminal-dot hero__terminal-dot--green" />
              <span className="hero__terminal-tab">portfolio.jsx</span>
            </div>
            <div className="hero__terminal-body">
              <div className="hero__terminal-line anim-type-line anim-delay-3">
                <span className="hero__t-purple">const</span>{" "}
                <span className="hero__t-blue">developer</span>{" "}
                <span className="hero__t-white">=</span>{" "}
                <span className="hero__t-yellow">{"{"}</span>
              </div>
              <div className="hero__terminal-line anim-type-line anim-delay-4">
                {"  "}
                <span className="hero__t-cyan">name</span>
                <span className="hero__t-white">: </span>
                <span className="hero__t-green">
                  &quot;{personal.name}&quot;
                </span>
                <span className="hero__t-white">,</span>
              </div>
              <div className="hero__terminal-line anim-type-line anim-delay-5">
                {"  "}
                <span className="hero__t-cyan">skills</span>
                <span className="hero__t-white">: </span>
                <span className="hero__t-yellow">[</span>
                <span className="hero__t-green">
                  &quot;React&quot;, &quot;Node&quot;, &quot;Python&quot;
                </span>
                <span className="hero__t-yellow">]</span>
                <span className="hero__t-white">,</span>
              </div>
              <div className="hero__terminal-line anim-type-line anim-delay-6">
                {"  "}
                <span className="hero__t-cyan">passion</span>
                <span className="hero__t-white">: </span>
                <span className="hero__t-green">
                  &quot;Building solutions&quot;
                </span>
                <span className="hero__t-white">,</span>
              </div>
              <div className="hero__terminal-line anim-type-line anim-delay-7">
                {"  "}
                <span className="hero__t-cyan">available</span>
                <span className="hero__t-white">: </span>
                <span className="hero__t-orange">true</span>
              </div>
              <div className="hero__terminal-line anim-type-line anim-delay-8">
                <span className="hero__t-yellow">{"}"}</span>
                <span className="hero__t-white">;</span>
              </div>
            </div>
          </div>

          {/* Floating tech badges around the terminal */}
          <div className="hero__float-badge hero__float-badge--1">⚛️ React</div>
          <div className="hero__float-badge hero__float-badge--2">🐍 Python</div>
          <div className="hero__float-badge hero__float-badge--3">🛢 SQL</div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-track">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
