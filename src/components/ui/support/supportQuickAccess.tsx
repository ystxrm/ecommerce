import React from "react";
import "./supportQuickAccess.css";

const items = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "Meus pedidos",
    desc: "Acompanhe seus pedidos, status de entrega e rastreio.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="1 4 1 10 7 10" /><polyline points="23 20 23 14 17 14" />
        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" />
      </svg>
    ),
    title: "Trocas e devoluções",
    desc: "Saiba como solicitar trocas e devoluções de produtos.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    title: "Formas de pagamento",
    desc: "Conheça todas as formas de pagamento aceitas.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Prazos e entregas",
    desc: "Consulte prazos de entrega e regiões atendidas.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Garantia e assistência",
    desc: "Informações sobre garantia e assistência técnica.",
  },
];

const SupportQuickAccess: React.FC = () => (
  <section className="support-quick">
    <h2 className="support-quick__title">Acesso rápido</h2>
    <div className="support-quick__grid">
      {items.map((item, i) => (
        <div className="support-quick__card" key={i}>
          <span className="support-quick__icon">{item.icon}</span>
          <h3 className="support-quick__card-title">{item.title}</h3>
          <p className="support-quick__card-desc">{item.desc}</p>
          <a href="#" className="support-quick__link">Acessar →</a>
        </div>
      ))}
    </div>
  </section>
);

export default SupportQuickAccess;