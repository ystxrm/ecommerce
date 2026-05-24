import React from "react";
import LaunchesHero from "../../components/ui/launchesHero";
import LaunchesFilter from "../../components/ui/launchesFilter";
import LaunchesGrid from "../../components/ui/launchesGrid";
import LaunchesTrustBar from "../../components/ui/launchesTrustBar";
import LaunchesNewsletter from "../../components/ui/launchesNewsLetter";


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