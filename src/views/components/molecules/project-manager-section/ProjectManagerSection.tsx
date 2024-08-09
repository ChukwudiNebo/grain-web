import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const ProjectManagerSection = () => {
  const { quote } = useIcons();
  return (
    <section className='bg-projectManagerBg bg-no-repeat bg-center bg-cover text-center py-[61px] md:pt-[90px] pb-[143px]'>
      <img
        src={quote}
        alt='grain consultant'
        className='mx-auto w-[56px] h-[56px] md:w-[91px] md:h-[91px]'
      />
      <p className='py-[32px] text-white text-base leading-[30px] md:text-[25px] md:leading-[30px] font-light w-[93%] md:max-w-[65%] mx-auto'>
        <i>
          The PMAG workshop was incredibly informative and engaging. I gained
          practical skills and knowledge that I could apply to my projects
          immediately
        </i>
      </p>
      <div className='flex flex-col'>
        <span className='text-lg md:text-3xl text-medium mb-[4px] md:mb-[2px]'>Emily R.</span>
        <span className='text-sm md:text-lg font-light text-primary-500'>Project Manager</span>
      </div>
    </section>
  );
};

export default ProjectManagerSection;
