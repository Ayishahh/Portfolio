import { useState, useEffect } from "react";
import personal from "../../data/personal";
import navigation from "../../data/navigation";
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#home" className="header__logo">
          <span className="header__logo-symbol">&lt;</span>
          {personal.logo}
          <span className="header__logo-symbol"> /&gt;</span>
        </a>

        <nav className={`header__nav${menuOpen ? " header__nav--open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`header__link${activeSection === item.href ? " header__link--active" : ""}`}
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className={`header__burger${menuOpen ? " header__burger--active" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Header;
