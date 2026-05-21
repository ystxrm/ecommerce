import React from "react";
import "./footer.css";

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__newsletter">
        <p className="footer__news-title">Receba ofertas exclusivas</p>
        <p className="footer__news-desc">Cadastre-se e receba as melhores promoções no seu e-mail.</p>
      </div>

      <div className="footer__email">
        <input type="email" placeholder="Seu melhor e-mail" />
        <button>Cadastrar</button>
      </div>

      <div className="footer__social">
        <p className="footer__social-title">Siga-nos</p>
        <div className="footer__social-icons">
          {["instagram", "facebook", "youtube", "tiktok"].map((s) => (
            <a href="#" key={s} className="footer__social-icon" aria-label={s}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {s === "instagram" && <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></>}
                {s === "facebook" && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>}
                {s === "youtube" && <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor"/></>}
                {s === "tiktok" && <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;