import React from "react";

import "./bestSellers.css";
import BestSellersHero from "../../components/ui/bestSellers/bestSellersHero";
import BestSellersBreadcrumb from "../../components/ui/bestSellers/bestSellersBreadCrumb";
import BestSellersSidebar from "../../components/ui/bestSellers/bestSellersSideBar";
import BestSellersGrid from "../../components/ui/bestSellers/bestSellersGrid";
import BestSellersTrustBar from "../../components/ui/bestSellers/bestSellersTrustBar";

const MaisVendidos: React.FC = () => {
  return (
    <main>
      <BestSellersHero />
      <BestSellersBreadcrumb />
      <div className="mais-vendidos__body">
        <BestSellersSidebar />
        <BestSellersGrid />
      </div>
      <BestSellersTrustBar />
    </main>
  );
};

export default MaisVendidos;