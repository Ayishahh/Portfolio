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

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 120;

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollY + offset) {
          current = id;
        }
      }
      setActiveSection(`#${current}`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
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
