import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import { useParams } from 'react-router-dom';
import { useIcons } from '../../../hooks/useIcons';
import RelatedArticles from '../../components/molecules/related-articles/RelatedArticles';

const NewsDetails = () => {
  const { guyOnLaptop } = useIcons();
  const eventId = useParams();
  console.log(eventId);
  return (
    <LayoutWrapper>
      {' '}
      <div className='bg-white'>
        <div className='md:max-w-[1023px] w-full mx-auto px-2 pl-[17px] lg:pl-0 pr-[17px] lg:pr-0'>
          <div className='mb-[140px]'>
            <h2 className='text-[60px] leading-[70px] font-extrabold text-tertiary-500 pt-[96px] w-[75%]'>
              The Power of Data-Driven Decision Making in Business
            </h2>
            <p className='text-secondary-200 mt-[24px] mb-[64px] font-normal text-lg w-[80.5%]'>
              In today's fast-paced and competitive business landscape, making
              informed decisions is crucial for success. Data-driven decision
              making is a powerful approach that uses data and analytics to
              drive business decisions, rather than relying on intuition or
              guesswork. At GRAIN Consulting, we believe that data-driven
              decision making is essential for businesses that want to stay
              ahead of the curve
            </p>
            <img
              src={guyOnLaptop}
              alt='grain consult'
              className='w-[1024px] h-[560px]'
            />
          </div>
          <div className='border-[#EAECF0] border-t'>
            <h4 className='text-primary-600 pt-[100px] mb-[23px] font-bold text-[40px] leading-[38px]'>
              Benefits of Data-Driven Decision Making
            </h4>
            <div className='text-secondary-200 mb-[50px]'>
              <ul
                className='text-lg flex flex-col gap-y-[5px]'
                style={{ listStyleType: 'number', paddingLeft: '1.5rem' }}
              >
                <li>
                  Improved accuracy: Data-driven decision making reduces the
                  risk of errors and biases,leading to more accurate decisions.{' '}
                </li>
                <li>
                  Increased efficiency: Data analysis saves time and resources,
                  allowing you to make decisions quickly and effectively.
                </li>
                <li>
                  Better customer insights: Data helps you understand your
                  customers' needs and preferences, leading to more effective
                  marketing and sales strategies.
                </li>
                <li>
                  {' '}
                  Competitive advantage: Data-driven decision making sets you
                  apart from competitors and helps you stay ahead in the market.{' '}
                </li>
                <li>
                  Cost reduction: Data analysis helps you identify areas of
                  waste and inefficiency, leading to cost savings and improved
                  profitability.
                </li>
              </ul>
            </div>
          </div>
          <div>
            <img
              src={guyOnLaptop}
              alt='grain consult'
              className='w-[1024px] h-[560px]'
            />
            <h4 className='text-primary-600 pt-[100px] mb-[23px] font-bold text-[40px] leading-[38px]'>
              Best Practices for Data-Driven Decision Making
            </h4>
            <div className='text-secondary-200 mb-[50px]'>
              <ul
                className='text-lg flex flex-col gap-y-[5px]'
                style={{ listStyleType: 'number', paddingLeft: '1.5rem' }}
              >
                <li>
                  Define your objectives: Data-driven decision making reduces
                  the risk of errors and biases,leading to more accurate
                  decisions.
                </li>
                <li>
                  Collect and analyze relevant data: Data analysis saves time
                  and resources, allowing you to make decisions quickly and
                  effectively.
                </li>
                <li>
                  Use data visualization: Data helps you understand your
                  customers' needs and preferences, leading to more effective
                  marketing and sales strategies.
                </li>
                <li>
                  {' '}
                  Involve stakeholders: Data-driven decision making sets you
                  apart from competitors and helps you stay ahead in the market.
                </li>
                <li>
                  Continuously review and refine: Data analysis helps you
                  identify areas of waste and inefficiency, leading to cost
                  savings and improved profitability.
                </li>
              </ul>
            </div>
          </div>
          <div className='bg-[#F9FAFB] rounded-2xl p-[32px] mb-[30px]'>
            <h4 className='text-primary-600 text-[40px] font-bold mb-[20px]'>
              Conclusion
            </h4>
            <p className='text-secondary-200 font-normal text-lg w-[85%]'>
              Data-driven decision making is a powerful approach that can help
              businesses make informed decisions, reduce errors, and stay ahead
              of the competition. By following the best practices outlined
              above, you can harness the power of data to drive business
              success. Remember,data-driven decision making is a continuous
              process that requires ongoing review and refinement. With GRAIN
              Consulting, you can develop the skills and expertise you need to
              make data-driven decision making a core part of your business
              strategy.
            </p>
          </div>
        </div>
        <div className='container'>
          <RelatedArticles />
        </div>
      </div>
    </LayoutWrapper>
  );
};

export default NewsDetails;
