import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import ProjectManagerSection from '../../components/molecules/project-manager-section/ProjectManagerSection';
import TrendingInsights from '../../components/molecules/trending-insights/TrendingInsights';
import StartToday from '../../components/molecules/start-today/StartToday';
import BrightIdeas from '../../components/molecules/bright-ideas/BrightIdeas';
import UnlockYourPotential from '../../components/molecules/unlock-your-potential/UnlockYourPotential';
import CommunicationPotential from '../../components/molecules/communication-potential/CommunicationPotential';
import HomepageHero from '../../components/molecules/homepage-hero/HomepageHero';

const Homepage = () => {
  return (
    <div>
      <LayoutWrapper>
        <HomepageHero />
        <CommunicationPotential />
        {/* <UnlockYourPotential /> */}
        {/* <BrightIdeas /> */}
        <StartToday />
        <TrendingInsights />
        <ProjectManagerSection />
      </LayoutWrapper>
    </div>
  );
};

export default Homepage;
