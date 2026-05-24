import React from "react";
import "./style/bestSellersHero.css";

const BestSellersHero: React.FC = () => {
  return (
    <section className="bs-hero">
      <div className="bs-hero__content">
        <span className="bs-hero__label">MAIS VENDIDOS</span>
        <h1 className="bs-hero__title">
          Os produtos<br />
          <span className="bs-hero__title--highlight">mais amados</span><br />
          pelos nossos clientes!
        </h1>
        <p className="bs-hero__subtitle">
          Confira os itens mais vendidos e<br />
          escolhidos por quem entende de qualidade.
        </p>
      </div>
      <div className="bs-hero__visual">
        <div className="bs-hero__glow" />
        <div className="bs-hero__trophy">🏆</div>
        <div className="bs-hero__boxes">
          <div className="bs-hero__box bs-hero__box--1">Shop+</div>
          <div className="bs-hero__box bs-hero__box--2">Shop+</div>
          <div className="bs-hero__box bs-hero__box--3">Shop+</div>
          <div className="bs-hero__box bs-hero__box--4">Shop+</div>
        </div>
        <div className="bs-hero__arc" />
        <div className="bs-hero__particle bs-hero__particle--1" />
        <div className="bs-hero__particle bs-hero__particle--2" />
        <div className="bs-hero__particle bs-hero__particle--3" />
        <div className="bs-hero__particle bs-hero__particle--4" />
      </div>
    </section>
  );
};

export default BestSellersHero;