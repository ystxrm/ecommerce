import React from "react";
import ProductCard, { type Product } from "./productCard";
import "./productGrip.css";

const products: Product[] = [
  { id: 1, category: "Eletrônicos", name: "Fone de Ouvido Bluetooth", rating: 4.5, reviews: 128, price: "R$ 199,90", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  { id: 2, category: "Eletrônicos", name: "Smartwatch X Pro", rating: 4, reviews: 96, price: "R$ 299,90", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80" },
  { id: 3, category: "Calçados", name: "Tênis Casual Premium", rating: 4.5, reviews: 74, price: "R$ 159,90", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80" },
  { id: 4, category: "Acessórios", name: "Mochila Executiva", rating: 4, reviews: 43, price: "R$ 129,90", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80" },
  { id: 5, category: "Beleza", name: "Perfume Signature 100ml", rating: 4, reviews: 68, price: "R$ 89,90", image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80" },
];

const ProductGrid: React.FC = () => (
  <section className="product-grid">
    <div className="product-grid__inner">
      <div className="product-grid__header">
        <h2 className="product-grid__title">Destaques</h2>
        <a href="#" className="product-grid__link">Ver todos →</a>
      </div>
      <div className="product-grid__list">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductGrid;