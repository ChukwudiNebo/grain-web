import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import { useIcons } from '../../../hooks/useIcons';
import { Link } from 'react-router-dom';
import Button from '../../components/atoms/button/Button';

const Events = () => {
  const { upcomingEvents } = useIcons();
  const upcomingEventsData = [
    {
      id: 1,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
    {
      id: 2,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
    {
      id: 3,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
    {
      id: 4,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
    {
      id: 5,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
    {
      id: 6,
      img: upcomingEvents,
      title: 'VIRTUAL EVENTS | NETWORK',
      header: 'Strategic Communication Strategies for Business Success',
      paragraph: `Join us for an interactive workshop on strategic communication strategies tailored for business professionals. Learn how effective communication can drive success and enhance stakeholder engagement in today's dynamic business landscape.`,
      watchLink: '#',
    },
  ];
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
        <div className='bg-white'>
          <div className='container pt-[60px] pb-[15px]'>
            <h3 className='text-[36px] text-primary-600 font-bold'>Events</h3>
            <div className='flex justify-between items-baseline mt-[45px]'>
              {' '}
              <div className='md:w-[323px]'>
                <h5 className='border-b border-[#E6E2E2] font-medium text-[25px] text-secondary-200 pb-1'>
                  Webinar Library
                </h5>
                <div className='pt-[44px] text-tertiary-200 font-medium'>
                  {' '}
                  <p className='text-base'>
                    Strategic Communication Strategies for Business Success
                  </p>
                  <p className='py-[20px] text-base'>
                    Strategic Communication Strategies for Business Success
                  </p>
                  <p className='text-base'>
                    Strategic Communication Strategies for Business Success
                  </p>
                </div>
                <div className='text-[#3E4F25] text-base font-bold mt-[18px] border-y p-[18px]'>
                  REGISTER HERE
                </div>
              </div>
              <div className='w-[823px] pb-[197px]'>
                {' '}
                <div className='md:block hidden text-base font-normal text-primary-600 border-b border-[#E6E2E2] pb-2'>
                  <div className='flex items-start justify-start gap-[38px]'>
                    <div>All</div>
                    <div>Conference </div>
                    <div>Policy debate</div>
                    <div>Webinar</div>
                    <div>Workshops</div>
                    <div>Trends</div>
                  </div>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[79px] pb-[68px] md:mt-[45px]'>
                  {upcomingEventsData.map((data, index) => (
                    <div key={index} className='w-[100%]'>
                      <img src={data.img} alt='' />
                      <h6 className='text-[#D78860] text-base my-[15px]'>
                        {data.title}
                      </h6>
                      <h3 className='text-lg font-medium text-primary-600 mb-[14px]'>
                        {data.header}
                      </h3>
                      <p className='font-normal text-base leading-[27px] text-tertiary-600 mb-[18px] w-[90%]'>
                        {data.paragraph}
                      </p>
                      <Link to={data.watchLink} className='text-primary-700'>
                        <Button
                          heading='Watch'
                          greenArrowProp
                          className='border-none font-medium text-base'
                        />{' '}
                      </Link>
                    </div>
                  ))}
                </div>
                <div>
                  <Button
                    heading='View more'
                    className='bg-[#608030] text-white font-bold w-[138px]'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </div>
  );
};

export default Events;
