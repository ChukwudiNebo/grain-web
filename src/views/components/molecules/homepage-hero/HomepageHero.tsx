import React from 'react'
import Button from '../../atoms/button/Button';

const HomepageHero = () => {
  return (
    <div className='bg-homeBG bg-no-repeat bg-cover pb-[151px] pt-[151px]'>
      <h1 className='md:mb-[24px] text-white md:text-[65px] leading-[77px] font-bold mx-auto w-[60%]'>
        Empowering Your Success with Consulting Excellence
      </h1>
      <p className='text-white font-medium text-lg pt-[24px] pb-[47px] leading-[35px] text-center w-[60%] mx-auto'>
        Discover how the ever-evolving global economy shapes customer
        aspirations and influences our business approach. Dive into our
        enthusiasm for conducting meticulous field research and translating it
        into impactful outcomes in various market spaces. dices for achieving
        customer satisfaction, tend to focus on those goals.{' '}
      </p>
      <Button
        heading='Learn more'
        className=' text-white border-primary-100 w-[164px] bg-primary-100 mx-auto'
        whiteArrowProp
      />
    </div>
  );
}

export default HomepageHero
