import React from "react";
import "./style/categoryHero.css";

const CategoryHero: React.FC = () => (
  <section className="cat-hero">
    <div className="cat-hero__content">
      <h1 className="cat-hero__title">Categorias</h1>
      <p className="cat-hero__sub">Encontre tudo o que você precisa<br />em um só lugar.</p>
    </div>
    <div className="cat-hero__img">
      <svg width="320" height="200" viewBox="0 0 320 200" fill="none">
        <rect x="60" y="60" width="180" height="120" rx="12" fill="#2a2a2a" opacity="0.8"/>
        <path d="M80 80 L240 80 L220 160 L100 160 Z" fill="#333" stroke="#444" strokeWidth="2"/>
        <circle cx="115" cy="172" r="10" fill="#555"/>
        <circle cx="205" cy="172" r="10" fill="#555"/>
        <line x1="120" y1="80" x2="108" y2="160" stroke="#444" strokeWidth="1.5"/>
        <line x1="160" y1="80" x2="160" y2="160" stroke="#444" strokeWidth="1.5"/>
        <line x1="200" y1="80" x2="212" y2="160" stroke="#444" strokeWidth="1.5"/>
        <line x1="84" y1="105" x2="236" y2="105" stroke="#444" strokeWidth="1.5"/>
        <line x1="88" y1="130" x2="232" y2="130" stroke="#444" strokeWidth="1.5"/>
        <rect x="125" y="86" width="50" height="40" rx="4" fill="#f5a623" opacity="0.9"/>
        <rect x="147" y="86" width="6" height="40" fill="#e09410" opacity="0.5"/>
        <rect x="125" y="104" width="50" height="4" fill="#e09410" opacity="0.5"/>
        <ellipse cx="98" cy="100" rx="18" ry="22" fill="#1a1a1a" stroke="#555" strokeWidth="2"/>
        <ellipse cx="98" cy="100" rx="10" ry="13" fill="#333"/>
      </svg>
    </div>
  </section>
);

export default CategoryHero;