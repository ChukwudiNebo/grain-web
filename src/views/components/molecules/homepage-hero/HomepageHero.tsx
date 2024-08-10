import React from 'react'
import Button from '../../atoms/button/Button';

const HomepageHero = () => {
  return (
    <div className='bg-homeBG bg-no-repeat bg-cover pb-[137px] md:pb-[151px] pt-[57px] md:pt-[151px]'>
      <h1 className='md:mb-[24px] text-white text-[40px] md:text-[65px] leading-[48px] md:leading-[77px] font-bold mx-auto text-center w-[90%] lg:w-[60%]'>
        Empowering Your Success with Consulting Excellence
      </h1>
      <p className='text-white font-light lg:font-medium text-base md:text-lg pt-[24px] pb-[47px] leading-[35px] text-center w-[92%] lg:w-[60%] mx-auto'>
        Discover how the ever-evolving global economy shapes customer
        aspirations and influences our business approach. Dive into our
        enthusiasm for conducting meticulous field research and translating it
        into impactful outcomes in various market spaces. dices for achieving
        customer satisfaction, tend to focus on those goals.{' '}
      </p>
      <Button
        heading='Learn more'
        className=' text-white border-primary-100 w-[144px] md:w-[164px] bg-primary-100 mx-auto'
        whiteArrowProp
      />
    </div>
  );
}

export default HomepageHero
