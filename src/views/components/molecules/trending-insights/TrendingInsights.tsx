import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const TrendingInsights = () => {
  const { trendingInsights, trendingInsights2, trendingInsights3 } = useIcons();
  const trendingInsightsData = [
    {
      id: 1,
      img: trendingInsights,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 2,
      img: trendingInsights2,
      title: 'PRESS RELEASE',
      heading: 'Strategic Communication for Business Success',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 3,
      img: trendingInsights3,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
  ];
  return (
    <section className='bg-white md:py-[159px]'>
      <div>
        <h1 className='md:mb-[88px] text-primary-600 md:text-[64px] leading-[60px] text-center font-extrabold'>
          Trending insights
        </h1>
        <div className='container md:flex md:gap-[32px]'>
          {trendingInsightsData.map((data, index) => (
            <div key={index}>
              <img
                src={data.img}
                alt='grain consulting'
                className='md:w-[384px] md:h-[240px]'
              />
              <h6 className='text-primary-800 md:text-lg font-light mt-[20px]'>
                {data.title}
              </h6>
              <h3 className='text-primary-700 md:py-[10px] text-2xl w-[90%] font-medium'>
                {data.heading}
              </h3>
              <p className='text-secondary-200 w-[98%] mb-[24px] text-base'>
                {data.paragraph}
              </p>
              <p className='text-secondary-100 text-sm'>{data.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingInsights;
