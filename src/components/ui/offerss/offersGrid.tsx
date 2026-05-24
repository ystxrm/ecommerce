import React from "react";
import { Link } from "react-router-dom";
import "./style/offersGrid.css";

interface OfferProduct {
  id: number;
  category: string;
  name: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
}

const products: OfferProduct[] = [
  {
    id: 1,
    category: "Eletrônicos",
    name: "Fone de Ouvido Bluetooth",
    rating: 4.5,
    reviews: 128,
    price: 199.9,
    originalPrice: 299.9,
    discount: 32,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80",
  },
  {
    id: 2,
    category: "Celulares",
    name: "iPhone 13 128GB",
    rating: 4.5,
    reviews: 342,
    price: 3299.0,
    originalPrice: 4500.0,
    discount: 28,
    image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=300&q=80",
  },
  {
    id: 3,
    category: "Eletrodomésticos",
    name: "Air Fryer Philco 4,4L",
    rating: 4.5,
    reviews: 256,
    price: 259.9,
    originalPrice: 399.9,
    discount: 35,
    image: "https://images.unsplash.com/photo-1648704559904-7e29e8e45e79?w=300&q=80",
  },
  {
    id: 4,
    category: "Beleza e Perfumaria",
    name: "Perfume Importado Feminino 100ml",
    rating: 4,
    reviews: 98,
    price: 149.9,
    originalPrice: 299.9,
    discount: 40,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80",
  },
  {
    id: 5,
    category: "Eletrônicos",
    name: "Smartwatch X Pro",
    rating: 4.5,
    reviews: 189,
    price: 299.9,
    originalPrice: 399.9,
    discount: 35,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80",
  },
  {
    id: 6,
    category: "Informática",
    name: "Mouse Gamer RGB",
    rating: 4,
    reviews: 214,
    price: 89.9,
    originalPrice: 149.9,
    discount: 30,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&q=80",
  },
  {
    id: 7,
    category: "Moda",
    name: "Tênis Casual Unissex",
    rating: 5,
    reviews: 76,
    price: 119.9,
    originalPrice: 199.9,
    discount: 22,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80",
  },
  {
    id: 8,
    category: "Casa e Decoração",
    name: "Luminária LED de Mesa",
    rating: 4,
    reviews: 53,
    price: 59.9,
    originalPrice: 99.9,
    discount: 18,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&q=80",
  },
  {
    id: 9,
    category: "Esportes e Lazer",
    name: "Kit Musculação Completo",
    rating: 4.5,
    reviews: 107,
    price: 349.9,
    originalPrice: 599.9,
    discount: 25,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&q=80",
  },
  {
    id: 10,
    category: "Celulares",
    name: "Fone TWS Sem Fio",
    rating: 4,
    reviews: 165,
    price: 129.9,
    originalPrice: 219.9,
    discount: 29,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80",
  },
];

const renderStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, i) => {
    const full = i < Math.floor(rating);
    const half = !full && i < rating;
    return (
      <span key={i} className={`offers-grid__star${full ? " full" : half ? " half" : ""}`}>★</span>
    );
  });
};

const OffersGrid: React.FC = () => {
  return (
    <section className="offers-grid">
      <div className="offers-grid__header">
        <h2 className="offers-grid__title">Ofertas em destaque</h2>
        <Link to="/ofertas" className="offers-grid__see-all">
          Ver todas as ofertas →
        </Link>
      </div>
      <div className="offers-grid__list">
        {products.map((p) => (
          <div className="offers-grid__card" key={p.id}>
            <div className="offers-grid__image-wrap">
              <span className="offers-grid__badge">-{p.discount}%</span>
              <img src={p.image} alt={p.name} className="offers-grid__image" loading="lazy" />
            </div>
            <div className="offers-grid__info">
              <span className="offers-grid__category">{p.category}</span>
              <h3 className="offers-grid__name">{p.name}</h3>
              <div className="offers-grid__rating">
                {renderStars(p.rating)}
                <span className="offers-grid__reviews">({p.reviews})</span>
              </div>
              <div className="offers-grid__pricing">
                <span className="offers-grid__price">
                  R$ {p.price.toFixed(2).replace(".", ",")}
                </span>
                <span className="offers-grid__original">
                  R$ {p.originalPrice.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <button className="offers-grid__cart-btn" title="Adicionar ao carrinho">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

export default OffersGrid;