import React, { useState } from "react";
import "./style/categorySidebar.css";

const categories = [
  { label: "Todos os produtos", icon: "⊞", active: true },
  { label: "Eletrônicos",        icon: "🖥" },
  { label: "Informática",        icon: "💻" },
  { label: "Celulares e Smartphones", icon: "📱" },
  { label: "Casa e Decoração",   icon: "🏠" },
  { label: "Eletrodomésticos",   icon: "⚙" },
  { label: "Moda",               icon: "👕" },
  { label: "Beleza e Perfumaria",icon: "💄" },
  { label: "Esportes e Lazer",   icon: "⚽" },
  { label: "Bebês e Infantil",   icon: "🧸" },
  { label: "Livros e Papelaria", icon: "📚" },
  { label: "Automotivo",         icon: "🚗" },
  { label: "Pet Shop",           icon: "🐾" },
  { label: "Alimentos e Bebidas",icon: "🛒" },
  { label: "Saúde e Bem-estar",  icon: "❤" },
  { label: "Brinquedos e Games", icon: "🎮" },
];

const CategorySidebar: React.FC = () => {
  const [active, setActive] = useState("Todos os produtos");

  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar__menu">
        <h3 className="cat-sidebar__title">Todas as categorias</h3>
        <ul className="cat-sidebar__list">
          {categories.map((c) => (
            <li key={c.label}>
              <button
                className={`cat-sidebar__item ${active === c.label ? "cat-sidebar__item--active" : ""}`}
                onClick={() => setActive(c.label)}
              >
                <span className="cat-sidebar__icon">{c.icon}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="cat-sidebar__promo">
        <p className="cat-sidebar__promo-title">Ofertas exclusivas</p>
        <p className="cat-sidebar__promo-desc">Descontos imperdíveis em várias categorias!</p>
        <button className="cat-sidebar__promo-btn">Ver ofertas</button>
      </div>
    </aside>
  );
};

export default CategorySidebar;