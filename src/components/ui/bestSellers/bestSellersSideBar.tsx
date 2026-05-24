import React, { useState } from "react";
import "./style/bestSellersSidebar.css";

const categories = [
  { id: "all", label: "Todas as categorias", icon: "⊞" },
  { id: "eletronicos", label: "Eletrônicos", icon: "🖥" },
  { id: "informatica", label: "Informática", icon: "💻" },
  { id: "celulares", label: "Celulares e Smartphones", icon: "📱" },
  { id: "casa", label: "Casa e Decoração", icon: "🏠" },
  { id: "eletrodomesticos", label: "Eletrodomésticos", icon: "🔌" },
  { id: "moda", label: "Moda", icon: "👕" },
  { id: "beleza", label: "Beleza e Perfumaria", icon: "✨" },
  { id: "esportes", label: "Esportes e Lazer", icon: "⚽" },
  { id: "bebes", label: "Bebês e Infantil", icon: "🍼" },
  { id: "livros", label: "Livros e Papelaria", icon: "📚" },
  { id: "automotivo", label: "Automotivo", icon: "🚗" },
  { id: "petshop", label: "Pet Shop", icon: "🐾" },
  { id: "alimentos", label: "Alimentos e Bebidas", icon: "🛒" },
  { id: "saude", label: "Saúde e Bem-estar", icon: "❤️" },
  { id: "games", label: "Brinquedos e Games", icon: "🎮" },
];

const ratingFilters = [
  { stars: 5, count: 1234 },
  { stars: 4, count: 2345 },
  { stars: 3, count: 3456 },
  { stars: 2, count: 456 },
  { stars: 1, count: 78 },
];

interface BestSellersSidebarProps {
  onCategoryChange?: (id: string) => void;
}

const BestSellersSidebar: React.FC<BestSellersSidebarProps> = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(5000);
  const [activeRatings, setActiveRatings] = useState<number[]>([]);

  const handleCategory = (id: string) => {
    setActiveCategory(id);
    if (onCategoryChange) onCategoryChange(id);
  };

  const toggleRating = (stars: number) => {
    setActiveRatings((prev) =>
      prev.includes(stars) ? prev.filter((r) => r !== stars) : [...prev, stars]
    );
  };

  const renderStars = (count: number, filled = true) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`bs-sidebar__star${i < count && filled ? " filled" : ""}`}>★</span>
    ));

  return (
    <aside className="bs-sidebar">
      {/* Categories */}
      <div className="bs-sidebar__section">
        <h3 className="bs-sidebar__section-title">Categorias</h3>
        <ul className="bs-sidebar__cat-list">
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                className={`bs-sidebar__cat-item${activeCategory === cat.id ? " bs-sidebar__cat-item--active" : ""}`}
                onClick={() => handleCategory(cat.id)}
              >
                <span className="bs-sidebar__cat-icon">{cat.icon}</span>
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Rating filter */}
      <div className="bs-sidebar__section">
        <h3 className="bs-sidebar__section-title">Filtros</h3>
        <p className="bs-sidebar__filter-label">Avaliação mínima</p>
        <ul className="bs-sidebar__rating-list">
          {ratingFilters.map((r) => (
            <li key={r.stars}>
              <label className="bs-sidebar__rating-item">
                <input
                  type="checkbox"
                  className="bs-sidebar__checkbox"
                  checked={activeRatings.includes(r.stars)}
                  onChange={() => toggleRating(r.stars)}
                />
                <span className="bs-sidebar__stars">{renderStars(r.stars)}</span>
                <span className="bs-sidebar__rating-count">({r.count.toLocaleString("pt-BR")})</span>
              </label>
            </li>
          ))}
        </ul>

        {/* Price range */}
        <p className="bs-sidebar__filter-label" style={{ marginTop: 20 }}>Faixa de preço</p>
        <input
          type="range"
          min={0}
          max={5000}
          step={50}
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="bs-sidebar__range"
        />
        <div className="bs-sidebar__price-labels">
          <span>R$ 0</span>
          <span>R$ {priceRange.toLocaleString("pt-BR")}+</span>
        </div>
      </div>
    </aside>
  );
};

export default BestSellersSidebar;