import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const AboutGrainConsult = () => {
  const { aboutImageOne } = useIcons();
  return (
    <section className='bg-white'>
      <div className='container'>
        <div className='md:w-[58.2rem] mx-auto text-center md:pt-[65px] text-xl md:leading-[30px] text-secondary-200'>
          Organizations, groups and individuals who want to make a difference in
          a competitive environment, need services that will help make their
          aspirations a reality. That is what we do. Our consultancy provides
          Public Relations and Business Development services that are unique and
          strategic in developing economies. We save you costs and deliver a
          better value, with a framework that helps us to analyze data of
          stakeholder trends against material conditions that shaperelationships
          in various business sectors. Management strategies we deploy come from
          team workthat is assured from a better understanding of how the
          dynamic of the global economy affectsmarket segments in Africa, Asia,
          the Americas and Europe at any time.
        </div>
        <div className='flex flex-wrap items-center gap-[50px] my-[64px]'>
          <div>
            <img src={aboutImageOne} alt='' />
          </div>
          <div>
            <img src='' alt='' />
          </div>
        </div>
        <div className='md:w-[60.2rem] mx-auto text-center md:pb-[80px] text-xl md:leading-[30px] text-secondary-200'>
          At GRAIN, we uphold fairness, dignity, and distinction as fundamental
          to each person's self-esteem. These values are not just words on
          paper; they are the guiding principles that shape every interaction,
          decision, and strategy we undertake. Here's how we embody our values:
        </div>
      </div>
    </section>
  );
};

export default AboutGrainConsult;
