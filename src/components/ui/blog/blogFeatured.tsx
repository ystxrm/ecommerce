import React from "react";
import "./style/blogFeatured.css";

const BlogFeatured: React.FC = () => {
  return (
    <div className="blog-featured">
      <div className="blog-featured__header">
        <h2 className="blog-featured__section-title">Destaques</h2>
        <a href="#" className="blog-featured__see-all">Ver todos os artigos →</a>
      </div>

      <div className="blog-featured__card">
        <div className="blog-featured__image-wrap">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"
            alt="Como escolher o fone de ouvido ideal"
            className="blog-featured__image"
          />
        </div>
        <div className="blog-featured__body">
          <span className="blog-featured__tag">EM DESTAQUE</span>
          <h3 className="blog-featured__title">
            Como escolher o fone de ouvido ideal para você
          </h3>
          <p className="blog-featured__excerpt">
            Saiba quais características realmente importam na hora de escolher o fone
            perfeito para o seu dia a dia.
          </p>
          <div className="blog-featured__meta">
            <span className="blog-featured__meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              20 de mai. de 2024
            </span>
            <span className="blog-featured__dot">·</span>
            <span className="blog-featured__meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
              6 min de leitura
            </span>
          </div>
          <a href="#" className="blog-featured__btn">Ler mais</a>
        </div>
      </div>
    </div>
  );
};

export default BlogFeatured;