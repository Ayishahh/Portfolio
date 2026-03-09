import personal from "../../data/personal";
import navigation from "../../data/navigation";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-symbol">&lt;</span>
              {personal.logo}
              <span className="footer__logo-symbol"> /&gt;</span>
            </a>
            <p className="footer__tagline">{personal.tagline}</p>
          </div>

          <nav className="footer__nav">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="footer__credit">
            Built using React & Vite
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
