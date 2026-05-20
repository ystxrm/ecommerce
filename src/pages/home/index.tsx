import React from "react";
import HeroBanner from "../../components/ui/herobanner";
import TrustBar from "../../components/ui/trustBar";
import ProductGrid from "../../components/ui/productGrip";
import PromoBanner from "../../components/ui/promoBanner";
import FeatureBar from "../../components/ui/FeatureBar";


const Home: React.FC = () => (
  <main>
    <HeroBanner />
    <TrustBar />
    <ProductGrid />
    <PromoBanner />
    <FeatureBar />
  </main>
);

export default Home;