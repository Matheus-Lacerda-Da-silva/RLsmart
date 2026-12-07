
import { useState } from "react";
import { ArrowRight, Menu, ShieldCheck, X } from "lucide-react";
import "./Header.css";

const navigationItems = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header__container">

        <a href="#inicio" className="header__logo" onClick={closeMenu}>
          <ShieldCheck size={38} strokeWidth={1.8} />

          <span className="header__brand">
            <strong>
              RL<span>Smart</span>
            </strong>
            <small>Soluções em Segurança</small>
          </span>
        </a>

        <button
          className="header__menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav
          className={`header__navigation ${
            menuOpen ? "header__navigation--open" : ""
          }`}
          aria-label="Navegação principal"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="header__link"
              onClick={closeMenu}
            >
              {item.label}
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
