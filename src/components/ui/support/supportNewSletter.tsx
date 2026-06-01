import React, { useState } from "react";
import "./supportNewSletter.css";

const SupportNewsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="support-newsletter">
      <div className="support-newsletter__left">
        <div className="support-newsletter__icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f5a623" strokeWidth="1.8">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </div>
        <div>
          <h3 className="support-newsletter__title">Fique por dentro das novidades!</h3>
          <p className="support-newsletter__desc">
            Cadastre-se e receba ofertas exclusivas, dicas e conteúdos especiais.
          </p>
        </div>
      </div>
      <div className="support-newsletter__right">
        {submitted ? (
          <span className="support-newsletter__success">✓ Cadastrado com sucesso!</span>
        ) : (
          <>
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="support-newsletter__input"
              onKeyDown={(e) => e.key === "Enter" && email.trim() && setSubmitted(true)}
            />
            <button
              className="support-newsletter__btn"
              onClick={() => email.trim() && setSubmitted(true)}
            >
              Cadastrar
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default SupportNewsletter;