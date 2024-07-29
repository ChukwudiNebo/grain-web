import React from 'react';

interface HeroBgProp {
  title?: string;
  header: string;
  paragraph?: string;
  children?: React.ReactNode;
}

const HeroBG = ({ title, header, paragraph,children }: HeroBgProp) => {
  return (
    <div className='bg-heroBG bg-right bg-no-repeat bg-cover text-center py-[138px]'>
      {title && (
        <h6 className='text-lg text-white font-extrabold md:mb-[35px] border-l-4 border-l-primary-100 w-fit mx-auto pl-3 h-fit'>
          {title}
        </h6>
      )}
      {header && (
        <h2 className='text-[55px] leading-[60px] font-extrabold'>{header}</h2>
      )}
      {paragraph && (
        <p className='text-base text-white font-normal md:mt-[20px] w-[50%] mx-auto'>
          {paragraph}
        </p>
      )}
      <div>{children}</div>
    </div>
  );
};

export default HeroBG;
