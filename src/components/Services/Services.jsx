import services from "../../data/services";
import "./Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header reveal">
          <span className="code-tag">// what I offer</span>
          <h2 className="section-title">
            My <span className="accent">Services</span>
          </h2>
          <p className="section-subtitle">
            Technical solutions designed to help businesses grow, optimize, and
            compete in the digital landscape.
          </p>
        </div>

        <div className="services__grid stagger-children">
          {services.map((service) => (
            <div key={service.id} className="services__card reveal">
              <div className="services__card-icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-desc">{service.description}</p>

              <div className="services__card-benefit">
                <span className="services__benefit-label">
                  How it helps your business:
                </span>
                <p className="services__benefit-text">{service.benefits}</p>
              </div>

              <div className="services__card-tech">
                {service.technologies.map((tech, idx) => (
                  <span key={idx} className="services__tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
