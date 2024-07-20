import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const InsightsAndRegional = () => {
  const { redCheckIcon, researchIcon } = useIcons();
  const researchCardData = [
    {
      id: 1,
      heading: 'Expert Analysis',
      paragraph:
        'Our team of experts provides in-depth analysis and commentary on the latest industry trends and developments, helping you stay informed and ahead of the curve',
    },
    {
      id: 2,
      heading: 'Thought Leadership',
      paragraph:
        'Our thought leadership section showcases our expertise and deep insights into relevant industry topics, providing you with the knowledge and tools you need to succeed',
    },
    {
      id: 3,
      heading: 'Industry Insights',
      paragraph:
        'Gain valuable insights into the latest industry trends, challenges, and opportunities, and discover how we can help you navigate the complex business landscape.',
    },
  ];
  return (
    <div className='bg-white'>
      <div className='container flex items-center gap-[96px] '>
        <div>
          <h4 className='text-3xl text-primary-600 font-bold'>
            Insights & Trends
          </h4>
          <p className='text-lg font-normal text-secondary-400 mt-[16px] mb-[32px] w-[70%]'>
            Stay ahead of the curve with our latest PR insights, industry
            trends, and relevant topics.
          </p>
          <ul className='flex flex-col gap-[20px]'>
            <li>
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Public relations strategies and best practices
              </span>
            </li>
            <li>
              {' '}
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Industry trends and analysis{' '}
              </span>
            </li>
            <li>
              {' '}
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Thought leadership and expert opinions{' '}
              </span>
            </li>
            <li>
              {' '}
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Case studies and success stories{' '}
              </span>
            </li>
          </ul>
        </div>
        <div>
          <img src={researchIcon} alt='grain consult' className='h-[400px]' />
        </div>
      </div>
      <div className='container flex items-center gap-[96px]'>
        <div>
          <img src={researchIcon} alt='grain consult' className='h-[400px]' />
        </div>
        <div>
          <h4 className='text-3xl text-primary-600 font-bold w-[80%]'>
            Regional business environments and policy debates
          </h4>
          <p className='text-lg font-normal text-secondary-400 mt-[16px] mb-[32px] w-[70%]'>
            Stay ahead of the curve with our latest PR insights, industry
            trends, and relevant topics.
          </p>
          <ul className='flex flex-col gap-[20px]'>
            <li>
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Industry trends and market analysis
              </span>
            </li>
            <li>
              {' '}
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Economic and political developments
              </span>
            </li>
            <li>
              {' '}
              <span className='flex gap-[12px] text-lg font-normal text-secondary-400'>
                <img
                  src={redCheckIcon}
                  alt='grain consult'
                  className='w-[28px] h-[28px]'
                />
                Business opportunities and challenges
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className='container mt-[89px] pb-[153px]'>
        {' '}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          {researchCardData.map((data, index) => (
            <div key={index} className='border border-tertiary-300 w-[384px] rounded-lg py-[21px] px-[25px]'>
              <img
                src={researchIcon}
                alt='grain consult'
                className='w-[334px] h-[229px] mx-auto'
              />
              <h4 className='text-center text-xl text-primary-600 font-medium mt-[20px] mb-[9px]'>
                {data.heading}
              </h4>
              <p className='text-center text-base text-secondary-400 font-normal w-[90%] mx-auto'>
                {data.paragraph}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsAndRegional;
