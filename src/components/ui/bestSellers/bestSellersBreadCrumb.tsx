import React from "react";
import { Link } from "react-router-dom";
import "./style/bestSellersBreadCrumb.css";

const BestSellersBreadcrumb: React.FC = () => (
  <nav className="bs-breadcrumb">
    <Link to="/" className="bs-breadcrumb__link">Início</Link>
    <span className="bs-breadcrumb__sep">›</span>
    <span className="bs-breadcrumb__current">Mais Vendidos</span>
  </nav>
);

export default BestSellersBreadcrumb;