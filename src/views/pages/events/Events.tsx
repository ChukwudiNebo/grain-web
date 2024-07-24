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
          <div>Conference | Policy debates | Webinar | Workshops</div>
        </HeroBG>
        <div></div>
      </LayoutWrapper>
    </div>
  );
};

export default Events;
