import React, { useState } from "react";
import "./style/categoryGrid.css";

interface Category {
  name: string;
  count: string;
  image: string;
}

const categories: Category[] = [
  { name: "Eletrônicos",           count: "1.245 produtos", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  { name: "Informática",           count: "980 produtos",   image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80" },
  { name: "Celulares e Smartphones", count: "873 produtos", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80" },
  { name: "Casa e Decoração",      count: "1.126 produtos", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80" },
  { name: "Eletrodomésticos",      count: "564 produtos",   image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80" },
  { name: "Moda",                  count: "2.345 produtos", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80" },
  { name: "Beleza e Perfumaria",   count: "1.789 produtos", image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80" },
  { name: "Esportes e Lazer",      count: "932 produtos",   image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&q=80" },
  { name: "Bebês e Infantil",      count: "765 produtos",   image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=300&q=80" },
  { name: "Livros e Papelaria",    count: "1.254 produtos", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=300&q=80" },
  { name: "Automotivo",            count: "678 produtos",   image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80" },
  { name: "Pet Shop",              count: "543 produtos",   image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=300&q=80" },
  { name: "Alimentos e Bebidas",   count: "1.342 produtos", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&q=80" },
  { name: "Saúde e Bem-estar",     count: "876 produtos",   image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80" },
  { name: "Brinquedos e Games",    count: "1.108 produtos", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&q=80" },
];

const sortOptions = ["Destaques", "A-Z", "Z-A", "Mais produtos"];

const CategoryGrid: React.FC = () => {
  const [sort, setSort] = useState("Destaques");

  return (
    <section className="cat-grid">
      <div className="cat-grid__header">
        <h2 className="cat-grid__title">Todas as categorias</h2>
        <div className="cat-grid__sort">
          <label>Ordenar por:</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {sortOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <div className="cat-grid__list">
        {categories.map((cat) => (
          <a href="#" key={cat.name} className="cat-card">
            <div className="cat-card__img-wrap">
              <img src={cat.image} alt={cat.name} className="cat-card__img" />
            </div>
            <div className="cat-card__body">
              <p className="cat-card__name">{cat.name}</p>
              <p className="cat-card__count">{cat.count}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;