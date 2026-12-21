import { Mail, MapPin, Phone } from "lucide-react";
import { company, footerLinks } from "../../data/company";
import logo from "../../assets/images/rlsmart-logo.png";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src={logo} alt={company.name} className="footer__logo" />
            <p>
              Soluções em segurança eletrônica e automação residencial para
              sua casa, comércio ou empresa.
            </p>
          </div>

          <nav className="footer__column" aria-label="Links rápidos">
            <h3>Links rápidos</h3>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__column">
            <h3>Contato</h3>
            <ul>
              <li>
                <Phone size={17} />
                {company.phone}
              </li>
              <li>
                <Mail size={17} />
                {company.email}
              </li>
              <li>
                <MapPin size={17} />
                {company.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {company.name}. Todos os direitos reservados.
          </span>
          <span>Sua segurança, nossa prioridade.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;