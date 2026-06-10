import React from "react";
import "./categories.css";
import TrustBar from "../../components/ui/inicio/trustBar";
import CategoryHero from "../../components/ui/categories/categoryHero";
import CategorySidebar from "../../components/ui/categories/categorySidebar";
import CategoryGrid from "../../components/ui/categories/categoryGrid";

const Categorias: React.FC = () => (
  <div className="categorias-page">
    <CategoryHero />
    <div className="categorias-page__breadcrumb">
      <span>Início</span>
      <span className="sep">›</span>
      <span className="current">Categorias</span>
    </div>
    <div className="categorias-page__body">
      <CategorySidebar />
      <CategoryGrid />
    </div>
    <TrustBar />
  </div>
);

export default Categorias;