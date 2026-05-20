import React from "react";
import "./promoBanner.css";

const PromoBanner: React.FC = () => (
  <section className="promo">
    <div className="promo__inner">
      <div className="promo__content">
        <span className="promo__tag">PROMOÇÃO POR TEMPO LIMITADO</span>
        <h2 className="promo__title">Descontos que você<br />não pode perder!</h2>
        <p className="promo__desc">Aproveite ofertas incríveis em diversos produtos.</p>
        <a href="#" className="promo__btn">Ver promoções →</a>
      </div>
      <div className="promo__icon">
        <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
          <rect x="10" y="5" width="65" height="85" rx="8" fill="#1a1a1a"/>
          <circle cx="28" cy="30" r="6" fill="#f5a623"/>
          <line x1="40" y1="65" x2="65" y2="35" stroke="#f5a623" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="60" cy="68" r="6" fill="#f5a623"/>
          <text x="33" y="57" fontSize="28" fontWeight="900" fill="#f5a623">%</text>
        </svg>
      </div>
    </div>
  </section>
);

export default PromoBanner;