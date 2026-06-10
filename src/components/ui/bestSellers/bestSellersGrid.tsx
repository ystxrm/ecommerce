import React, { useState } from "react";
import "./style/bestSellersGrid.css";

interface Product {
  id: number;
  rank: number;
  category: string;
  name: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  image: string;
}

const products: Product[] = [
  { id: 1, rank: 1, category: "Eletrônicos", name: "Fone de Ouvido Bluetooth Wave Sound", rating: 5, reviews: 2456, price: 199.9, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  { id: 2, rank: 2, category: "Eletrodomésticos", name: "Air Fryer Oven 4L Digital Touch", rating: 4.5, reviews: 1892, price: 259.9, originalPrice: 399.9, image: "https://images.unsplash.com/photo-1648704559904-7e29e8e45e79?w=300&q=80" },
  { id: 3, rank: 3, category: "Celulares e Smartphones", name: "Smartphone X1 Pro 128GB", rating: 4.5, reviews: 1532, price: 3299.0, originalPrice: 4600.0, image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=300&q=80" },
  { id: 4, rank: 4, category: "Eletrônicos", name: "Smartwatch Ultra 2 GPS + Celular", rating: 5, reviews: 1312, price: 299.9, originalPrice: 599.9, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" },
  { id: 5, rank: 5, category: "Eletrodomésticos", name: "Aspirador de Pó Vertical Turbo Clean", rating: 4.5, reviews: 1102, price: 249.9, originalPrice: 349.9, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80" },
  { id: 6, rank: 6, category: "Informática", name: "Notebook Air Pro Intel i5 512GB", rating: 4.5, reviews: 987, price: 4299.0, originalPrice: 5999.0, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80" },
  { id: 7, rank: 7, category: "Beleza e Perfumaria", name: "Perfume Feminino Delicate 100ml", rating: 4.5, reviews: 875, price: 149.9, originalPrice: 229.9, image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80" },
  { id: 8, rank: 8, category: "Eletrônicos", name: "Fone Bluetooth AirPod Pro Wireless", rating: 4, reviews: 764, price: 189.9, originalPrice: 299.9, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80" },
  { id: 9, rank: 9, category: "Moda", name: "Camiseta Básica Premium", rating: 4.5, reviews: 645, price: 59.9, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80" },
  { id: 10, rank: 10, category: "Eletrodomésticos", name: "Liquidificador Power Blend 1200W", rating: 5, reviews: 612, price: 199.9, originalPrice: 299.9, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=300&q=80" },
  { id: 11, rank: 11, category: "Esportes e Lazer", name: "Cadeira Gamer Pro Ergonômica", rating: 4.5, reviews: 598, price: 799.9, originalPrice: 1199.9, image: "https://images.unsplash.com/photo-1511918984145-570b32e5bcce?w=300&q=80" },
  { id: 12, rank: 12, category: "Eletrônicos", name: "Caixa de Som JBL Charge Essential 2", rating: 4.5, reviews: 582, price: 329.9, originalPrice: 589.9, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80" },
];

const fmt = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

const renderStars = (rating: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={`bs-grid__star${i < Math.floor(rating) ? " full" : i < rating ? " half" : ""}`}>★</span>
  ));

const rankClass = (rank: number) => {
  if (rank === 1) return "bs-grid__rank--gold";
  if (rank === 2) return "bs-grid__rank--silver";
  if (rank === 3) return "bs-grid__rank--bronze";
  return "";
};

const BestSellersGrid: React.FC = () => {
  const [sort, setSort] = useState("Mais Vendidos");

  return (
    <section className="bs-grid">
      <div className="bs-grid__header">
        <div>
          <h2 className="bs-grid__title">Mais Vendidos</h2>
          <p className="bs-grid__count">Mostrando 1-12 de 120 produtos</p>
        </div>
        <div className="bs-grid__sort">
          <span>Ordenar por:</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bs-grid__select">
            <option>Mais Vendidos</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais avaliados</option>
          </select>
        </div>
      </div>

      <div className="bs-grid__list">
        {products.map((p) => (
          <div className="bs-grid__card" key={p.id}>
            <div className="bs-grid__image-wrap">
              <span className={`bs-grid__rank ${rankClass(p.rank)}`}>{p.rank}</span>
              <img src={p.image} alt={p.name} className="bs-grid__image" loading="lazy" />
            </div>
            <div className="bs-grid__info">
              <span className="bs-grid__category">{p.category}</span>
              <h3 className="bs-grid__name">{p.name}</h3>
              <div className="bs-grid__rating">
                {renderStars(p.rating)}
                <span className="bs-grid__reviews">({p.reviews.toLocaleString("pt-BR")})</span>
              </div>
              <div className="bs-grid__pricing">
                <span className="bs-grid__price">R$ {fmt(p.price)}</span>
                {p.originalPrice && (
                  <span className="bs-grid__original">R$ {fmt(p.originalPrice)}</span>
                )}
              </div>
              <button className="bs-grid__cart-btn" title="Adicionar ao carrinho">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellersGrid;