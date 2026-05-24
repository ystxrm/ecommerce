import React from "react";
import LaunchesHero from "../../components/ui/lancamentos/launchesHero";
import LaunchesGrid from "../../components/ui/lancamentos/launchesGrid";
import LaunchesFilter from "../../components/ui/lancamentos/launchesFilter";
import LaunchesTrustBar from "../../components/ui/lancamentos/launchesTrustBar";
import LaunchesNewsletter from "../../components/ui/lancamentos/launchesNewsLetter";



const Lancamentos: React.FC = () => {
  return (
    <main>
      <LaunchesHero />
      <LaunchesFilter />
      <LaunchesGrid />
      <LaunchesTrustBar />
      <LaunchesNewsletter />
    </main>
  );
};

export default Lancamentos;