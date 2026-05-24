import React, { useState } from "react";
import "./style/blogGrid.css";

interface Article {
  id: number;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
}

const articles: Article[] = [
  { id: 1, category: "TECNOLOGIA", title: "Notebook ou Desktop: qual é a melhor opção?", date: "18 de mai. de 2024", readTime: "5 min de leitura", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80" },
  { id: 2, category: "GUIA DE PRODUTOS", title: "Guia completo: tudo sobre smartphones em 2024", date: "15 de mai. de 2024", readTime: "7 min de leitura", image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=400&q=80" },
  { id: 3, category: "REVIEWS", title: "Review: Smartwatch X Pro vale a pena?", date: "12 de mai. de 2024", readTime: "6 min de leitura", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  { id: 4, category: "DICAS DE COMPRA", title: "Como montar o setup perfeito para estudar ou trabalhar", date: "10 de mai. de 2024", readTime: "6 min de leitura", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80" },
  { id: 5, category: "DICAS DE COMPRA", title: "Como aproveitar as melhores ofertas da Shop+", date: "8 de mai. de 2024", readTime: "4 min de leitura", image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" },
  { id: 6, category: "TECNOLOGIA", title: "Os melhores fones Bluetooth custo-benefício", date: "5 de mai. de 2024", readTime: "5 min de leitura", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80" },
];

const BlogGrid: React.FC = () => {
  const [visible, setVisible] = useState(6);

  return (
    <section className="blog-grid">
      <h2 className="blog-grid__title">Últimos artigos</h2>
      <div className="blog-grid__list">
        {articles.slice(0, visible).map((a) => (
          <article className="blog-grid__card" key={a.id}>
            <div className="blog-grid__image-wrap">
              <img src={a.image} alt={a.title} className="blog-grid__image" loading="lazy" />
            </div>
            <div className="blog-grid__info">
              <span className="blog-grid__category">{a.category}</span>
              <h3 className="blog-grid__card-title">{a.title}</h3>
              <div className="blog-grid__meta">
                <span>{a.date}</span>
                <span className="blog-grid__dot">·</span>
                <span>{a.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      {visible < articles.length && (
        <div className="blog-grid__more-wrap">
          <button className="blog-grid__more-btn" onClick={() => setVisible((v) => v + 6)}>
            Ver mais artigos
          </button>
        </div>
      )}
    </section>
  );
};

export default BlogGrid;