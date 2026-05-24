import React from "react";
import { Link } from "react-router-dom";
import "./style/offersHero.css";

const OffersHero: React.FC = () => {
  return (
    <section className="offers-hero">
      <div className="offers-hero__content">
        <span className="offers-hero__label">OFERTAS IMPERDÍVEIS</span>
        <h1 className="offers-hero__title">
          As melhores ofertas<br />
          <span className="offers-hero__title--highlight">estão aqui!</span>
        </h1>
        <p className="offers-hero__subtitle">
          Descontos incríveis em produtos<br />
          selecionados especialmente para você.
        </p>
        <Link to="/ofertas" className="offers-hero__btn">
          Ver todas as ofertas →
        </Link>
      </div>
      <div className="offers-hero__visual">
        <div className="offers-hero__glow-ring" />
        <div className="offers-hero__tag-icon">
          <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M80 10 L150 80 L80 150 L10 80 Z"
              stroke="#f5a623"
              strokeWidth="6"
              fill="none"
              className="offers-hero__tag-outline"
            />
            <text x="80" y="95" textAnchor="middle" fontSize="52" fill="#f5a623" fontWeight="bold">%</text>
            <circle cx="58" cy="58" r="8" fill="#f5a623" />
          </svg>
        </div>
        <div className="offers-hero__particle offers-hero__particle--1" />
        <div className="offers-hero__particle offers-hero__particle--2" />
        <div className="offers-hero__particle offers-hero__particle--3" />
        <div className="offers-hero__particle offers-hero__particle--4" />
        <div className="offers-hero__particle offers-hero__particle--5" />
        <div className="offers-hero__particle offers-hero__particle--6" />
      </div>
    </section>
  );
};

export default OffersHero;