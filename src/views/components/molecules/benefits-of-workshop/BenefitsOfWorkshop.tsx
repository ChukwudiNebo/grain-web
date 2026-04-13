import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const BenefitsOfWorkshop = () => {
  const { redCheckIcon } = useIcons();
  const workshopAttendance = [
    {
      id: 1,
      paragraph:
        'Gain actionable insights and strategic advice from our expert consultants',
    },
    {
      id: 2,
      paragraph:
        'Access exclusive opportunities, such as one-on-one coaching or mentoring',
    },
    {
      id: 3,
      paragraph:
        'Enhance your business acumen and stay ahead of the competition with our cutting-edge knowledge',
    },
    {
      id: 4,
      paragraph:
        'Receive a certificate of completion and continuing education credits (if applicable)',
    },
    {
      id: 5,
      paragraph:
        'Network with fellow professionals and potential partners in the industry',
    },
    {
      id: 6,
      paragraph:
        'Join our community of alumni and stay connected with fellow attendees and our network of experts',
    },
    {
      id: 7,
      paragraph:
        'Learn from interactive and engaging presentations, case studies, and group discussions',
    },
    {
      id: 8,
      paragraph: 'Interactive sessions, case studies, and group discussions',
    },
    {
      id: 9,
      paragraph:
        'Take away practical tools and frameworks to apply in your business or organization',
    },
    { id: 10, paragraph: 'Improved team leadership and communication skills' },
    {
      id: 11,
      paragraph:
        'Boost your leadership and problem-solving skills to drive growth and innovation',
    },
    {
      id: 12,
      paragraph:
        'Increased confidence in managing complex projects and stakeholders',
    },
    {
      id: 13,
      paragraph:
        'Enjoy a supportive and stimulating environment that fosters collaboration and creativity',
    },
    {
      id: 14,
      paragraph: 'Networking opportunities with like-minded professionals',
    },
  ];

    const whatToExpectData = [
      {
        id: 1,
        paragraph: 'A dynamic and interactive learning environment',
      },
      {
        id: 2,
        paragraph:
          'A certificate of completion and continuing education credits (if applicable)',
      },
      {
        id: 3,
        paragraph:
          'Expert insights and guidance from our experienced consultants',
      },
      {
        id: 4,
        paragraph:
          'Access to our community of alumni and experts for ongoing support and guidance',
      },
      {
        id: 5,
        paragraph:
          'Engaging presentations, case studies, and group discussions',
      },
      {
        id: 6,
        paragraph:
          'Expert trainers with extensive project management experience',
      },
      {
        id: 7,
        paragraph:
          'Practical tools and frameworks to apply in your business or organization',
      },
      {
        id: 8,
        paragraph: 'Interactive sessions, case studies, and group discussions',
      },
      {
        id: 9,
        paragraph:
          'Opportunities for networking and collaboration with fellow professionals',
      },
      { id: 10, paragraph: 'Real-world examples and actionable insights' },
      {
        id: 11,
        paragraph:
          'A supportive,collaborative and stimulating environment that fosters creativity and innovation',
      },
      { id: 12, paragraph: 'Comprehensive workshop materials and resources' },
      {
        id: 13,
        paragraph:
          'A comprehensive workbook and resources to support your learning',
      },
      {
        id: 14,
        paragraph: 'Networking opportunities with like-minded professionals',
      },
    ];
  return (
    <div className='bg-[#FAFCEA]'>
      <div className='container'>
        {' '}
        <h4 className='text-[64px] leading-[70px] font-bold text-primary-600 pt-[96px] mb-[64px] mx-auto w-[80%] text-center'>
          Benefits of Workshop Attendance
        </h4>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-[12px] gap-y-[22px]'>
          {workshopAttendance.map((item, idx) => (
            <div>
              {' '}
              <span
                key={idx}
                style={{
                  // display: 'block',
                  textIndent: '-0.1em',
                  // paddingLeft: '1.5em',
                }}
                className='pb-[16px] flex items-center justify-start text-sm w-[90%] text-secondary-200'
              >
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[24px] h-[24px] mr-2'
                />{' '}
                {item.paragraph}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/*  */}
      <div className='container pb-[96px]'>
        {' '}
        <h4 className='text-[64px] leading-[70px] font-bold text-primary-600 pt-[96px] mb-[64px] mx-auto w-[80%] text-center'>
          What to Expect
        </h4>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-[12px] gap-y-[22px]'>
          {whatToExpectData.map((item, idx) => (
            <div>
              {' '}
              <span
                key={idx}
                style={{
                  // display: 'block',
                  textIndent: '-0.1em',
                  // paddingLeft: '1.5em',
                }}
                className='pb-[16px] flex items-center justify-start text-sm w-[90%] text-secondary-200'
              >
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[24px] h-[24px] mr-2'
                />{' '}
                {item.paragraph}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsOfWorkshop;
