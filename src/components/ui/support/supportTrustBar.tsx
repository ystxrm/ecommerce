import React from "react";
import "./supportTrustBar.css";

const items = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Atendimento seguro",
    desc: "Seus dados protegidos com segurança.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Horário de atendimento",
    desc: "Seg a Sex das 8h às 18h. Sáb das 8h às 12h.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Equipe especializada",
    desc: "Profissionais treinados para te ajudar.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    title: "Satisfação garantida",
    desc: "Nosso compromisso é com sua satisfação.",
  },
];

const SupportTrustBar: React.FC = () => (
  <section className="support-trust">
    {items.map((item, i) => (
      <div className="support-trust__item" key={i}>
        <span className="support-trust__icon">{item.icon}</span>
        <div className="support-trust__text">
          <strong className="support-trust__title">{item.title}</strong>
          <span className="support-trust__desc">{item.desc}</span>
        </div>
      </div>
    ))}
  </section>
);

export default SupportTrustBar;