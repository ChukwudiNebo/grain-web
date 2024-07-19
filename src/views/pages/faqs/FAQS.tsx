import React from 'react';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import WorkshopFaqs from '../../components/molecules/faqs-workshop/WorkshopFaqs';

const FAQS = () => {
  return (
    <>
      <LayoutWrapper>
        <HeroBG header='Frequently asked questions' />
        <WorkshopFaqs />
      </LayoutWrapper>
    </>
  );
};

export default FAQS;
