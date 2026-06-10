import React from "react";
import OffersHero from "../../components/ui/offerss/offersHero";
import OffersFilter from "../../components/ui/offerss/offersFilter";
import OffersGrid from "../../components/ui/offerss/offersGrid";
import DealOfDay from "../../components/ui/offerss/dealOfDay";
import OffersTrustBar from "../../components/ui/offerss/offersTrustBar";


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