import React from 'react';
import Button from '../../atoms/button/Button';
import { useIcons } from '../../../../hooks/useIcons';

const BrightIdeas = () => {
  const { brightIdea } = useIcons();
  return (
    <div className='bg-white flex flex-col md:flex-row items-center'>
      <div className='container md:pl-[110px]'>
        <h2 className='text-primary-600  md:text-[50px] md:leading-[60px] max-w-[500px] font-extrabold'>
          Fresh insights & bright ideas
        </h2>
        <p className='text-secondary-400 py-[35px] text-lg max-w-[85%]'>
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
        className='w-[798px] h-[549px] object-contain'
      />
    </div>
  );
};

export default BrightIdeas;
