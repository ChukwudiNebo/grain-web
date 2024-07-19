import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const ProjectManagerSection = () => {
  const { quote } = useIcons();
  return (
    <section className='bg-projectManagerBg bg-no-repeat bg-cover text-center pt-[90px] pb-[143px]'>
      <img
        src={quote}
        alt='grain consultant'
        className='mx-auto w-[91px] h-[91px]'
      />
      <p className='md:py-[32px] text-white md:text-[25px] md:leading-[30px] font-light max-w-[65%] mx-auto'>
        <i>
          The PMAG workshop was incredibly informative and engaging. I gained
          practical skills and knowledge that I could apply to my projects
          immediately
        </i>
      </p>
      <div className='flex flex-col'>
        <span className='text-3xl text-medium mb-[2px]'>Emily R.</span>
        <span className='text-lg font-light text-primary-500'>Project Manager</span>
      </div>
    </section>
  );
};

export default ProjectManagerSection;
