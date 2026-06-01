import React from "react";
import SupportHero from "../../components/ui/support/supportHero";
import SupportQuickAccess from "../../components/ui/support/supportQuickAccess";
import SupportFAQ from "../../components/ui/support/supportFaq";
import SupportTrustBar from "../../components/ui/support/supportTrustBar";
import SupportNewsletter from "../../components/ui/support/supportNewSletter";


const AtendimentoPage: React.FC = () => {
  return (
    <main>
      <SupportHero />
      <SupportQuickAccess />
      <SupportFAQ />
      <SupportTrustBar />
      <SupportNewsletter />
    </main>
  );
};

export default AtendimentoPage;