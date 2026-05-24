import React from "react";
import "./style/offersTrustBar.css";

const items = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Frete Grátis",
    desc: "Em compras acima de R$199",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Compra Segura",
    desc: "Seus dados protegidos 100%",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="1 4 1 10 7 10" /><polyline points="23 20 23 14 17 14" />
        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" />
      </svg>
    ),
    title: "Troca Garantida",
    desc: "Até 7 dias após o recebimento",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 8 8l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23 18v-.08z" />
      </svg>
    ),
    title: "Atendimento",
    desc: "Suporte rápido e humanizado",
  },
];

const OffersTrustBar: React.FC = () => {
  return (
    <section className="offers-trust-bar">
      {items.map((item, i) => (
        <div className="offers-trust-bar__item" key={i}>
          <span className="offers-trust-bar__icon">{item.icon}</span>
          <div className="offers-trust-bar__text">
            <strong className="offers-trust-bar__title">{item.title}</strong>
            <span className="offers-trust-bar__desc">{item.desc}</span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default OffersTrustBar;