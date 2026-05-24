import React from "react";
import "./style/blogHero.css";

const BlogHero: React.FC = () => {
  return (
    <section className="blog-hero">
      <div className="blog-hero__content">
        <span className="blog-hero__label">BLOG SHOP+</span>
        <h1 className="blog-hero__title">
          Conteúdo que<br />
          te ajuda a<br />
          <span className="blog-hero__title--highlight">escolher melhor.</span>
        </h1>
        <p className="blog-hero__subtitle">
          Dicas, tendências, reviews e muito mais<br />
          para facilitar suas escolhas.
        </p>
      </div>
      <div className="blog-hero__visual">
        <div className="blog-hero__screen">
          <div className="blog-hero__screen-bar">
            <span /><span /><span />
          </div>
          <div className="blog-hero__screen-body">
            <div className="blog-hero__screen-line blog-hero__screen-line--title" />
            <div className="blog-hero__screen-line" />
            <div className="blog-hero__screen-line blog-hero__screen-line--short" />
            <div className="blog-hero__screen-img" />
          </div>
        </div>
        <img
          className="blog-hero__laptop-img"
          src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80"
          alt="Blog Shop+"
        />
        <div className="blog-hero__badge">Shop+</div>
        <div className="blog-hero__particle blog-hero__particle--1" />
        <div className="blog-hero__particle blog-hero__particle--2" />
        <div className="blog-hero__particle blog-hero__particle--3" />
      </div>
    </section>
  );
};

export default BlogHero;