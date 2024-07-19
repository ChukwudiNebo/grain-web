import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import UnravelingGlobalEconomic from '../../components/molecules/unraveling-global-economic/UnravelingGlobalEconomic';

const Expertise = () => {
  return (
    <div>
      <LayoutWrapper>
        <HeroBG
          title='EXPERTISE'
          header='Expert Insight Hub'
          paragraph='We foster collaborative communication that drives sustainable success and growth.'
        />
        <UnravelingGlobalEconomic />
      </LayoutWrapper>
    </div>
  );
};

export default Expertise;
