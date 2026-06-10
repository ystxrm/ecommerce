import React from "react";
import HeroBanner from "../../components/ui/inicio/heroBanner";
import TrustBar from "../../components/ui/inicio/trustBar";
import ProductGrid from "../../components/ui/inicio/productGrip";
import PromoBanner from "../../components/ui/inicio/promoBanner";
import FeatureBar from "../../components/ui/inicio/featureBar";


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