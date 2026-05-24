import React from "react";
import "./style/launchesTrustBar.css";

const items = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Novidades toda semana",
    desc: "Sempre trazemos os lançamentos mais quentes para você.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Produtos oficiais",
    desc: "Lançamentos com garantia e procedência 100% garantida.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    title: "Parcelamento facilitado",
    desc: "Parcele em até 12x no cartão ou aproveite nossas condições exclusivas.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 8 8l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23 18v-.08z" />
      </svg>
    ),
    title: "Atendimento premium",
    desc: "Nossa equipe está pronta para te ajudar no que precisar.",
  },
];

const LaunchesTrustBar: React.FC = () => {
  return (
    <section className="launches-trust-bar">
      {items.map((item, i) => (
        <div className="launches-trust-bar__item" key={i}>
          <span className="launches-trust-bar__icon">{item.icon}</span>
          <div className="launches-trust-bar__text">
            <strong className="launches-trust-bar__title">{item.title}</strong>
            <span className="launches-trust-bar__desc">{item.desc}</span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default LaunchesTrustBar;