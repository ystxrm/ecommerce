import React, { useState } from "react";
import "./style/offersFilter.css";

const categories = [
  { id: "all", label: "Todas as ofertas", icon: "🏷️" },
  { id: "eletronicos", label: "Eletrônicos", icon: "⚡" },
  { id: "celulares", label: "Celulares", icon: "📱" },
  { id: "informatica", label: "Informática", icon: "💻" },
  { id: "casa", label: "Casa e Decoração", icon: "🏠" },
  { id: "eletrodomesticos", label: "Eletrodomésticos", icon: "🔌" },
  { id: "moda", label: "Moda", icon: "👕" },
  { id: "beleza", label: "Beleza e Perfumaria", icon: "✨" },
  { id: "esportes", label: "Esportes e Lazer", icon: "⚽" },
];

interface OffersFilterProps {
  onCategoryChange?: (id: string) => void;
}

const OffersFilter: React.FC<OffersFilterProps> = ({ onCategoryChange }) => {
  const [active, setActive] = useState("all");

  const handleClick = (id: string) => {
    setActive(id);
    if (onCategoryChange) onCategoryChange(id);
  };

  return (
    <div className="offers-filter">
      <div className="offers-filter__track">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`offers-filter__item${active === cat.id ? " offers-filter__item--active" : ""}`}
            onClick={() => handleClick(cat.id)}
          >
            <span className="offers-filter__icon">{cat.icon}</span>
            <span className="offers-filter__label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default OffersFilter;