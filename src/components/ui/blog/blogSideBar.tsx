import React, { useState } from "react";
import "./style/blogSideBar.css";

const categories = [
  { id: "all", label: "Todas as categorias", icon: "⊞" },
  { id: "tecnologia", label: "Tecnologia", icon: "🖥" },
  { id: "dicas", label: "Dicas de Compra", icon: "🛍" },
  { id: "guia", label: "Guia de Produtos", icon: "📖" },
  { id: "reviews", label: "Reviews", icon: "⭐" },
  { id: "novidades", label: "Novidades", icon: "🚀" },
  { id: "estilo", label: "Estilo de Vida", icon: "❤️" },
];

const topArticles = [
  { id: 1, title: "Como escolher o notebook ideal para o seu perfil", readTime: "7 min de leitura", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=80&q=80" },
  { id: 2, title: "5 gadgets que facilitam seu dia a dia", readTime: "5 min de leitura", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&q=80" },
  { id: 3, title: "Diferença entre fone on-ear, over-ear e in-ear", readTime: "4 min de leitura", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&q=80" },
  { id: 4, title: "Cuidados essenciais para aumentar a vida útil dos seus eletrônicos", readTime: "6 min de leitura", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=80&q=80" },
  { id: 5, title: "Tendências de tecnologia para ficar de olho em 2024", readTime: "8 min de leitura", image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=80&q=80" },
];

const BlogSidebar: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <aside className="blog-sidebar">
      {/* Search */}
      <div className="blog-sidebar__search-wrap">
        <input
          type="text"
          placeholder="Buscar artigos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="blog-sidebar__search"
        />
        <button className="blog-sidebar__search-btn" title="Buscar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </div>

      {/* Categories */}
      <div className="blog-sidebar__section">
        <h3 className="blog-sidebar__section-title">Categorias</h3>
        <ul className="blog-sidebar__cat-list">
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                className={`blog-sidebar__cat-item${activeCategory === cat.id ? " blog-sidebar__cat-item--active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="blog-sidebar__cat-icon">{cat.icon}</span>
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Top articles */}
      <div className="blog-sidebar__section">
        <h3 className="blog-sidebar__section-title">Artigos mais lidos</h3>
        <ul className="blog-sidebar__top-list">
          {topArticles.map((a, i) => (
            <li key={a.id} className="blog-sidebar__top-item">
              <span className="blog-sidebar__top-rank">{String(i + 1).padStart(2, "0")}</span>
              <img src={a.image} alt={a.title} className="blog-sidebar__top-img" />
              <div className="blog-sidebar__top-info">
                <span className="blog-sidebar__top-title">{a.title}</span>
                <span className="blog-sidebar__top-time">{a.readTime}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter */}
      <div className="blog-sidebar__newsletter">
        <h3 className="blog-sidebar__newsletter-title">Receba novidades no seu e-mail</h3>
        <p className="blog-sidebar__newsletter-desc">Cadastre-se e receba conteúdos exclusivos toda semana.</p>
        {subscribed ? (
          <span className="blog-sidebar__newsletter-success">✓ Cadastrado!</span>
        ) : (
          <>
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="blog-sidebar__newsletter-input"
              onKeyDown={(e) => e.key === "Enter" && email.trim() && setSubscribed(true)}
            />
            <button
              className="blog-sidebar__newsletter-btn"
              onClick={() => email.trim() && setSubscribed(true)}
            >
              Cadastar
            </button>
          </>
        )}
      </div>
    </aside>
  );
};

export default BlogSidebar;