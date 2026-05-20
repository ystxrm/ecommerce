import React from "react";
import "./productCard.css";

export interface Product {
  id: number;
  category: string;
  name: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

const Stars: React.FC<{ rating: number }> = ({ rating }) => (
  <span className="stars">
    {[1,2,3,4,5].map((i) => (
      <svg key={i} width="12" height="12" viewBox="0 0 24 24"
        fill={i <= Math.round(rating) ? "#f5a623" : "none"}
        stroke="#f5a623" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </span>
);

const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <div className="product-card">
    <div className="product-card__img-wrap">
      <img src={product.image} alt={product.name} className="product-card__img" />
    </div>
    <div className="product-card__body">
      <span className="product-card__category">{product.category}</span>
      <h3 className="product-card__name">{product.name}</h3>
      <div className="product-card__rating">
        <Stars rating={product.rating} />
        <span className="product-card__reviews">({product.reviews})</span>
      </div>
      <div className="product-card__footer">
        <span className="product-card__price">{product.price}</span>
        <button className="product-card__btn" aria-label="Adicionar ao carrinho">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
);

export default ProductCard;