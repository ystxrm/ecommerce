import React from "react";
import { Link } from "react-router-dom";
import "./style/launchesHero.css";

const LaunchesHero: React.FC = () => {
  return (
    <section className="launches-hero">
      <div className="launches-hero__content">
        <span className="launches-hero__label">LANÇAMENTOS</span>
        <h1 className="launches-hero__title">
          Novidades que<br />
          chegaram para<br />
          <span className="launches-hero__title--highlight">surpreender você!</span>
        </h1>
        <p className="launches-hero__subtitle">
          Tecnologia, estilo e inovação.<br />
          Os produtos mais recentes,<br />
          selecionados especialmente para você.
        </p>
        <Link to="/lancamentos" className="launches-hero__btn">
          Ver todos os lançamentos →
        </Link>
      </div>
      <div className="launches-hero__visual">
        <div className="launches-hero__glow-ring" />
        <div className="launches-hero__products">
          <img
            className="launches-hero__img launches-hero__img--phone"
            src="https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=300&q=80"
            alt="Smartphone"
          />
          <img
            className="launches-hero__img launches-hero__img--headphone"
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80"
            alt="Headphone"
          />
          <img
            className="launches-hero__img launches-hero__img--watch"
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80"
            alt="Smartwatch"
          />
        </div>
        <div className="launches-hero__particle launches-hero__particle--1" />
        <div className="launches-hero__particle launches-hero__particle--2" />
        <div className="launches-hero__particle launches-hero__particle--3" />
        <div className="launches-hero__particle launches-hero__particle--4" />
      </div>
    </section>
  );
};

export default LaunchesHero;