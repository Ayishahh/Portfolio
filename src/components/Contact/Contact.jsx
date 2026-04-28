import { useState } from "react";
import personal from "../../data/personal";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personal.contact.email}?subject=Portfolio Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="code-tag">// get in touch</span>
          <h2 className="section-title">
            Let's <span className="accent">Connect</span>
          </h2>
          {/* <p className="section-subtitle">
            Have a project in mind or want to discuss how I can help your
            business? Reach out, I would love to hear from you.
          </p> */}
        </div>

        <div className="contact__grid">
          <div className="contact__info reveal-left">
            <div className="contact__info-card">
              <div className="contact__info-item">
                <span className="contact__info-icon">✉️</span>
                <div>
                  <span className="contact__info-label">Email</span>
                  <a
                    href={`mailto:${personal.contact.email}`}
                    className="contact__info-value"
                  >
                    {personal.contact.email}
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">📱</span>
                <div>
                  <span className="contact__info-label">Phone</span>
                  <span className="contact__info-value">
                    {personal.contact.phone}
                  </span>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">💼</span>
                <div>
                  <span className="contact__info-label">LinkedIn</span>
                  <a
                    href={personal.contact.linkedin}
                    className="contact__info-value"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {personal.contact.linkedin.replace("https://", "")}
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">🐙</span>
                <div>
                  <span className="contact__info-label">GitHub</span>
                  <a
                    href={personal.contact.github}
                    className="contact__info-value"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {personal.contact.github.replace("https://", "")}
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">📍</span>
                <div>
                  <span className="contact__info-label">Location</span>
                  <span className="contact__info-value">
                    {personal.contact.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <form className="contact__form reveal-right" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name" className="contact__label">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="contact__input"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email" className="contact__label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="contact__input"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message" className="contact__label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="contact__input contact__textarea"
                placeholder="Tell me about your project..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact__submit">
              Send Message
              <span className="contact__submit-arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
