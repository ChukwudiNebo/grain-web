import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import PmagCurriculum from '../../components/molecules/pmag-curriculum/PmagCurriculum';
import StartToday from '../../components/molecules/start-today/StartToday';
import BenefitsOfWorkshop from '../../components/molecules/benefits-of-workshop/BenefitsOfWorkshop';
import GrainOfTheMatter from '../../components/molecules/grain-of-the-matter/GrainOfTheMatter';

const PmagWorkshop = () => {
  return (
    <>
      <LayoutWrapper>
        <HeroBG
          title='Performance Management Academy Global '
          header='PMAG Workshop Empowerment'
        />
        <PmagCurriculum />
        <BenefitsOfWorkshop />
        <StartToday />
        <GrainOfTheMatter />
      </LayoutWrapper>
    </>
  );
};

export default PmagWorkshop;
