import React, { useState } from "react";
import "./heroBanner.css";

const HeroBanner: React.FC = () => {
  const [slide, setSlide] = useState(0);

  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__tag">OFERTAS EXCLUSIVAS</span>
        <h1 className="hero__title">
          Tudo que você precisa,<br />
          com os <span>melhores preços!</span>
        </h1>
        <p className="hero__subtitle">
          Produtos selecionados com qualidade<br />
          e preço justo para o seu dia a dia.
        </p>
        <a href="#" className="hero__btn">
          Comprar agora →
        </a>
      </div>

      <div className="hero__badge">
        <span className="hero__badge-pre">ATÉ</span>
        <span className="hero__badge-pct">50%</span>
        <span className="hero__badge-off">OFF</span>
      </div>

      <div className="hero__dots">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            className={`hero__dot ${slide === i ? "hero__dot--active" : ""}`}
            onClick={() => setSlide(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;