import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import { useIcons } from '../../../hooks/useIcons';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import Button from '../../components/atoms/button/Button';
import { Link } from 'react-router-dom';

const Insight = () => {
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
    {
      id: 4,
      img: trendingInsights,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 5,
      img: trendingInsights2,
      title: 'PRESS RELEASE',
      heading: 'Strategic Communication for Business Success',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 6,
      img: trendingInsights3,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 7,
      img: trendingInsights,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 8,
      img: trendingInsights2,
      title: 'PRESS RELEASE',
      heading: 'Strategic Communication for Business Success',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
    {
      id: 9,
      img: trendingInsights3,
      title: 'PRESS RELEASE',
      heading: 'The Power of Data-Driven Decision Making in Business',
      paragraph:
        'Learn how to make informed decisions with our latest blog post, exploring the benefits and best practices of data-driven decision making in b.......',
      date: 'February 15, 2023',
    },
  ];
  return (
    <div>
      <LayoutWrapper>
        <div className='bg-white pb-[192px]'>
          <HeroBG
            title='NEWS & INSIGHTS'
            header='Thinking That Transform'
            paragraph='Unlock the potential of our resource center, accessing valuable information and insights for your business growth.'
          />
          <div className='md:block hidden text-base font-bold text-primary-600 mt-[46px]'>
            <div className='flex items-center justify-center gap-[40px]'>
              <div>All</div>
              <div>AWARDS</div>
              <div>CULTURE</div>
              <div>INSIGHTS</div>
              <div>RESEARCH</div>
              <div>WEBINARS</div>
            </div>
          </div>
          <div className='container grid grid-cols-1 md:grid-cols-3 md:gap-[32px] mt-[86px] gap-y-[45px] mb-[45px]'>
            {trendingInsightsData.map((data, index) => (
              <Link to={`/news-insights/${data.id}`} key={index}>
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
              </Link>
            ))}
          </div>
          <Button
            heading='Read more'
            className=' bg-primary-100 border-primary-100 w-[164px] mx-auto'
          />
        </div>
      </LayoutWrapper>
    </div>
  );
};

export default Insight;
