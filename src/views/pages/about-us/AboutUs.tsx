import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import AboutGrainConsult from '../../components/molecules/about-grain-consult/AboutGrainConsult';
import AboutGrainConsultMission from '../../components/molecules/about-grain-consult-mission/AboutGrainConsultMission';
import ExpertsBehindPmagWorkshop from '../../components/molecules/experts-behind-pmag-workshop/ExpertsBehindPmagWorkshop';
import ProjectManagerSection from '../../components/molecules/project-manager-section/ProjectManagerSection';

const AboutUs = () => {
  return (
    <div>
      <LayoutWrapper>
        <HeroBG header='ABOUT US' />
        <AboutGrainConsult />
        <AboutGrainConsultMission />
        <ExpertsBehindPmagWorkshop />
        <ProjectManagerSection />
      </LayoutWrapper>
    </div>
  );
};

export default AboutUs;
