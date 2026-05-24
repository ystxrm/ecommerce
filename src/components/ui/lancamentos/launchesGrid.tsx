import React, { useState } from "react";
import "./style/launchesGrid.css";

interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  installments: number;
  installmentValue: number;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    category: "Eletrônicos",
    name: "Fone de Ouvido SoundPro Max",
    price: 499.9,
    installments: 10,
    installmentValue: 48.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80",
  },
  {
    id: 2,
    category: "Celulares",
    name: "Smartphone X1 Pro 256GB",
    price: 5999.0,
    installments: 12,
    installmentValue: 499.91,
    image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=300&q=80",
  },
  {
    id: 3,
    category: "Eletrônicos",
    name: "Smartwatch Ultra 2 GPS + Cellular",
    price: 2299.0,
    installments: 10,
    installmentValue: 229.9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80",
  },
  {
    id: 4,
    category: "Informática",
    name: "Notebook Air Pro M2 512GB",
    price: 7499.0,
    installments: 12,
    installmentValue: 624.91,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80",
  },
  {
    id: 5,
    category: "Eletrônicos",
    name: "Fone Bluetooth AirBeat Pods",
    price: 299.9,
    installments: 6,
    installmentValue: 49.98,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80",
  },
  {
    id: 6,
    category: "Eletrodomésticos",
    name: "Air Fryer Oven 2 em 1 12L Digital",
    price: 899.9,
    installments: 10,
    installmentValue: 89.99,
    image: "https://images.unsplash.com/photo-1648704559904-7e29e8e45e79?w=300&q=80",
  },
  {
    id: 7,
    category: "Eletrodomésticos",
    name: "Robô Aspirador Smart Clean X10",
    price: 1899.0,
    installments: 10,
    installmentValue: 189.9,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80",
  },
  {
    id: 8,
    category: "Beleza e Perfumaria",
    name: "Perfume Essence For Him 100ml",
    price: 199.9,
    installments: 6,
    installmentValue: 33.31,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80",
  },
  {
    id: 9,
    category: "Moda",
    name: "Tênis Urban Runner Lite",
    price: 349.9,
    installments: 7,
    installmentValue: 49.98,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80",
  },
  {
    id: 10,
    category: "Esportes e Lazer",
    name: "Cadeira Gamer Pro Ergonômica",
    price: 1299.0,
    installments: 10,
    installmentValue: 129.9,
    image: "https://images.unsplash.com/photo-1511918984145-570b32e5bcce?w=300&q=80",
  },
];

const fmt = (n: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const LaunchesGrid: React.FC = () => {
  const [sort, setSort] = useState("Mais recentes");

  return (
    <section className="launches-grid">
      <div className="launches-grid__header">
        <h2 className="launches-grid__title">Lançamentos em destaque</h2>
        <div className="launches-grid__sort">
          <span>Ordenar por:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="launches-grid__select"
          >
            <option>Mais recentes</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais vendidos</option>
          </select>
        </div>
      </div>

      <div className="launches-grid__list">
        {products.map((p) => (
          <div className="launches-grid__card" key={p.id}>
            <div className="launches-grid__image-wrap">
              <span className="launches-grid__badge">LANÇAMENTO</span>
              <button className="launches-grid__fav" title="Favoritar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <img src={p.image} alt={p.name} className="launches-grid__image" loading="lazy" />
            </div>
            <div className="launches-grid__info">
              <span className="launches-grid__category">{p.category}</span>
              <h3 className="launches-grid__name">{p.name}</h3>
              <div className="launches-grid__pricing">
                <span className="launches-grid__price">R$ {fmt(p.price)}</span>
                <span className="launches-grid__installment">
                  em até {p.installments}x de R$ {fmt(p.installmentValue)}
                </span>
              </div>
              <button className="launches-grid__cart-btn" title="Adicionar ao carrinho">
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

export default LaunchesGrid;