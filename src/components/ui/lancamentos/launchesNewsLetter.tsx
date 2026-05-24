import React, { useState } from "react";
import "./style/launchesNewsLetter.css";

const LaunchesNewsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="launches-newsletter">
      <div className="launches-newsletter__left">
        <div className="launches-newsletter__icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f5a623" strokeWidth="1.8">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </div>
        <div>
          <h3 className="launches-newsletter__title">Não perca nenhum lançamento!</h3>
          <p className="launches-newsletter__desc">
            Cadastre-se e receba as novidades e lançamentos exclusivos em primeira mão.
          </p>
        </div>
      </div>
      <div className="launches-newsletter__right">
        {submitted ? (
          <span className="launches-newsletter__success">✓ Cadastrado com sucesso!</span>
        ) : (
          <>
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="launches-newsletter__input"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button className="launches-newsletter__btn" onClick={handleSubmit}>
              Cadastrar
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default LaunchesNewsletter;