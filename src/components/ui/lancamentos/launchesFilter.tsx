import React, { useState } from "react";
import "./style/launchesFilter.css";

const categories = [
  { id: "all", label: "Todos os lançamentos", icon: "🚀" },
  { id: "eletronicos", label: "Eletrônicos", icon: "⚡" },
  { id: "celulares", label: "Celulares", icon: "📱" },
  { id: "informatica", label: "Informática", icon: "💻" },
  { id: "casa", label: "Casa e Decoração", icon: "🏠" },
  { id: "eletrodomesticos", label: "Eletrodomésticos", icon: "🔌" },
  { id: "moda", label: "Moda", icon: "👕" },
  { id: "beleza", label: "Beleza e Perfumaria", icon: "✨" },
  { id: "esportes", label: "Esportes e Lazer", icon: "⚽" },
];

interface LaunchesFilterProps {
  onCategoryChange?: (id: string) => void;
}

const LaunchesFilter: React.FC<LaunchesFilterProps> = ({ onCategoryChange }) => {
  const [active, setActive] = useState("all");

  const handleClick = (id: string) => {
    setActive(id);
    if (onCategoryChange) onCategoryChange(id);
  };

  return (
    <div className="launches-filter">
      <div className="launches-filter__track">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`launches-filter__item${active === cat.id ? " launches-filter__item--active" : ""}`}
            onClick={() => handleClick(cat.id)}
          >
            <span className="launches-filter__icon">{cat.icon}</span>
            <span className="launches-filter__label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LaunchesFilter;