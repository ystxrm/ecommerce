import React from "react";
import OffersHero from "../../components/ui/offersHero";
import OffersFilter from "../../components/ui/offersFilter";
import OffersGrid from "../../components/ui/offersgrid";
import DealOfDay from "../../components/ui/Dealofday";
import OffersTrustBar from "../../components/ui/offersTrustBar";


const Ofertas: React.FC = () => {
  return (
    <main>
      <OffersHero />
      <OffersFilter />
      <OffersGrid />
      <DealOfDay />
      <OffersTrustBar />
    </main>
  );
};

export default Ofertas;