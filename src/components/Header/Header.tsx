import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "../../data/company";
import logo from "../../assets/images/rlsmart-logo.png";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const closeMenu = (): void => setMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="header">
      <div className="header__container">
        <a href="#inicio" className="header__logo" onClick={closeMenu}>
          <img
            src={logo}
            alt="RLSmart - CFTV e automação residencial"
            className="header__logo-image"
          />
        </a>

        <button
          className="header__menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav
          className={`header__navigation ${
            menuOpen ? "header__navigation--open" : ""
          }`}
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="header__link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contato"
            className="header__cta header__cta--mobile"
            onClick={closeMenu}
          >
            Solicite um orçamento
            <ArrowRight size={17} />
          </a>
        </nav>

        <a href="#contato" className="header__cta header__cta--desktop">
          Solicite um orçamento
          <ArrowRight size={17} />
        </a>
      </div>
    </header>
  );
}

export default Header;