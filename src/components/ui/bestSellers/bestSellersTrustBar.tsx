import React from "react";
import "./style/bestSellersTrustBar.css";

const items = [
  {
    icon: "⭐",
    title: "Os preferidos",
    desc: "Produtos mais comprados e bem avaliados",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Compra segura",
    desc: "Ambiente 100% seguro para suas compras",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: "Qualidade garantida",
    desc: "Produtos originais com garantia",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 8 8l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23 18v-.08z" />
      </svg>
    ),
    title: "Atendimento",
    desc: "Suporte rápido e humanizado",
  },
];

const BestSellersTrustBar: React.FC = () => (
  <section className="bs-trust">
    {items.map((item, i) => (
      <div className="bs-trust__item" key={i}>
        <span className="bs-trust__icon">{item.icon}</span>
        <div className="bs-trust__text">
          <strong className="bs-trust__title">{item.title}</strong>
          <span className="bs-trust__desc">{item.desc}</span>
        </div>
      </div>
    ))}
  </section>
);

export default BestSellersTrustBar;