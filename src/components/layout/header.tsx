import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

interface NavItem {
  label: string;
  href: string;
}

interface TopItem extends NavItem {
  icon: React.ReactNode;
  badge?: string;
}

const topItems: TopItem[] = [
  { label: "Entrar",    href: "/entrar",   icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  )},
  { label: "Favoritos", href: "/favoritos",  icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )},
  { label: "Carrinho",  href: "/carrinho",  icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  )},
];

const navItems: NavItem[] = [
  { label: "Início",       href: "/" },
  { label: "Categorias",   href: "/categorias" },
  { label: "Ofertas",      href: "/ofertas" },
  { label: "Lançamentos",  href: "/lancamentos" },
  { label: "Mais Vendidos",href: "/mais-vendidos" },
  { label: "Blog",         href: "/blog" },
  { label: "Atendimento",  href: "/atendimento" },
];

const Header: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="header__top">
        <Link to="/" className="header__logo">
          Shop<span>+</span>
        </Link>

        <div className="header__search">
          <input type="text" placeholder="Buscar produtos, marcas e mais..." />
          <button aria-label="Buscar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </div>

        <div className="header__actions">
          {topItems.map((item) => (
            <Link to={item.href} key={item.label} className="header__action">
              <div className="header__action-icon">
                {item.icon}
                {item.badge && <span className="header__badge">{item.badge}</span>}
              </div>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <nav className="header__nav">
        <ul className="header__nav-list">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.href}
                className={`header__nav-link ${pathname === item.href ? "header__nav-link--active" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;