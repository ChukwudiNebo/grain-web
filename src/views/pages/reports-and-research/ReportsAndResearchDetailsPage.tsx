import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';

const ReportsAndResearchDetailsPage = () => {
  return (
    <>
      <LayoutWrapper>
        {' '}
        <HeroBG header='Research & Reports'>
          <div>
            <p>Field studies & analysis </p>
            <p>Issues profiling</p>
            <p>Trends Tracking & Analysis</p>
          </div>
        </HeroBG>
        <div className='bg-white py-[173px]'>
          <div className='container'>
            <h3 className='text-primary-600 text-[50px] leading-[44px] text-center font-extrabold'>
              Grain of the Matter
            </h3>
            <p className='text-secondary-200 text-xl leading-[35px] mx-auto w-[80%] mt-[47px] mb-[80px]'>
              Why customers can count on us: first is that we share with them
              knowledge of the full scope of their challenge and its
              implications. Then we help to work it all out in a way that meets
              their aspirations. Our big emphasis on stakeholders does that: To
              us stakeholders are bigger than the definition:
            </p>
          </div>
        </div>
      </LayoutWrapper>
    </>
  );
};

export default ReportsAndResearchDetailsPage;
