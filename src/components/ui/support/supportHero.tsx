import React, { useState } from "react";
import "./supportHero.css";

const SupportHero: React.FC = () => {
  const [query, setQuery] = useState("");

  return (
    <section className="support-hero">
      <div className="support-hero__content">
        <span className="support-hero__label">ATENDIMENTO SHOP+</span>
        <h1 className="support-hero__title">
          Estamos aqui<br />
          <span className="support-hero__title--highlight">para te ajudar!</span>
        </h1>
        <p className="support-hero__subtitle">
          Nossa equipe está pronta para oferecer<br />
          o melhor atendimento e suporte para você.
        </p>
        <div className="support-hero__search">
          <input
            type="text"
            placeholder="Como podemos te ajudar hoje?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="support-hero__search-input"
          />
          <button className="support-hero__search-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      <div className="support-hero__visual">
        <div className="support-hero__glow" />
        <div className="support-hero__headset">🎧</div>
        <div className="support-hero__plus">+</div>
        <div className="support-hero__bubble">
          <span /><span /><span />
        </div>
        <div className="support-hero__particle support-hero__particle--1" />
        <div className="support-hero__particle support-hero__particle--2" />
        <div className="support-hero__particle support-hero__particle--3" />
        <div className="support-hero__particle support-hero__particle--4" />
      </div>
    </section>
  );
};

export default SupportHero;