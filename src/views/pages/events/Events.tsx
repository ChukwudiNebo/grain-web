import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';

const Events = () => {
  return (
    <div>
      <LayoutWrapper>
        <HeroBG
          header='Upcoming Events'
          paragraph='Explore upcoming workshops, policy debates, and other relevant events hosted by Grain Consulting. Stay informed about industry trends, regulatory changes, and networking opportunities to enhance your professional development and strategic decision-making.'
        >
          <div className='pt-[24px]'>
            <span className='pr-3'>Conference</span>|{' '}
            <span className='px-3'>Policy debates</span>|{' '}
            <span className='px-3'>Webinar</span>|
            <span className='pl-3'>Workshops</span>
          </div>
        </HeroBG>
        <div></div>
      </LayoutWrapper>
    </div>
  );
};

export default Events;
