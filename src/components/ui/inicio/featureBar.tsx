import React from "react";
import "./featureBar.css";

const features = [
  {
    icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    title: "Variedade",
    desc: "Milhares de produtos para você escolher",
  },
  {
    icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
    title: "Qualidade",
    desc: "Produtos selecionados com os melhores padrões",
  },
  {
    icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
    title: "Melhores Preços",
    desc: "Ofertas e condições imperdíveis",
  },
  {
    icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
    title: "Satisfação",
    desc: "Clientes satisfeitos é a nossa prioridade",
  },
];

const FeatureBar: React.FC = () => (
  <section className="featurebar">
    <div className="featurebar__inner">
      {features.map((f) => (
        <div className="featurebar__item" key={f.title}>
          <div className="featurebar__icon">{f.icon}</div>
          <p className="featurebar__title">{f.title}</p>
          <p className="featurebar__desc">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FeatureBar;