import React from 'react';
import Button from '../../atoms/button/Button';
import { useIcons } from '../../../../hooks/useIcons';

const BrightIdeas = () => {
  const { brightIdea } = useIcons();
  return (
    <div className='bg-white flex flex-col md:flex-row items-center max-md:pb-[59px]'>
      <div className='container md:pl-[110px] max-md:order-1'>
        <h2 className='text-primary-600 text-3xl  xl:text-[50px] md:leading-[60px] max-w-[500px] font-extrabold max-md:mt-[93px]'>
          Fresh insights & bright ideas
        </h2>
        <p className='text-secondary-400 py-[35px] text-base md:text-lg md:max-w-[85%] font-light'>
          Stay ahead of the curve with our latest PR insights, industry trends,
          and relevant topics.
        </p>
        <Button
          heading='Learn more'
          className=' text-primary-100 border-primary-100 w-[164px]'
          greenArrowProp
        />
      </div>
      <img
        src={brightIdea}
        alt='grain consultant'
        className='xl:w-[798px] xl:h-[549px] object-contain'
      />
    </div>
  );
};

export default BrightIdeas;
