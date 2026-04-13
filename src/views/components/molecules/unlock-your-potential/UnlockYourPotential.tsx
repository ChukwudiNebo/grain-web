import React from 'react';
import Button from '../../atoms/button/Button';
import { useIcons } from '../../../../hooks/useIcons';

const UnlockYourPotential = () => {
  const { brightIdea, checkIcon } = useIcons();
  const unlockYourPotentialData = [
    {
      id: 1,
      img: brightIdea,
      title: 'Objectives',
      paragraph:
        'PMAG workshops are designed to enhance performance levels in leading African business sectors by providing participants with practical skills and knowledge.',
      listOne: 'Develop practical skills for real-world challenges',
      listTwo: 'Foster strategic thinking and problem-solving abilities',
      listThree: 'Empower participants to drive success in their organizations',
    },
    {
      id: 2,
      img: brightIdea,
      title: 'Curriculum',
      paragraph:
        'Our workshops cover a range of topics essential for professional development, including strategic communication, stakeholder engagement, crisis management, brand positioning, and media strategy.',
      listOne: 'Strategic communication for effective messaging',
      listTwo: 'Stakeholder engagement techniques for building relationships',
      listThree: 'Crisis management strategies for navigating challenges',
    },
    {
      id: 3,
      img: brightIdea,
      title: 'Target Audience',
      paragraph:
        'PMAG workshops are tailored for professionals and organizations operating in African business sectors seeking to improve their communication and strategic capabilities.',
      listOne:
        'Professionals seeking communication enhancement in African business sectors',
      listTwo: 'Organizations aiming to bolster strategic capabilities',
      listThree:
        'Individuals looking to refine communication skills for professional growth',
    },
  ];
  return (
    <div className='container'>
      <h1 className='text-[25px] md:text-[50px] md:leading-[70px] text-center font-extrabold text-white md:w-[60%] mx-auto'>
        Unlock Your Potential with PMAG{' '}
        <span className='text-[#bc9e13]'>Workshops</span>
      </h1>
      <div className='my-[56px] lg:my-[98px] flex flex-col  gap-[72px] lg:gap-[98px]'>
        {unlockYourPotentialData.map((data, index) => (
          <div
            key={index}
            className='flex flex-col lg:flex-row items-center lg:gap-[96px]'
          >
            <img
              src={data.img}
              alt='grain consultant'
              className={`object-contain w-full h-[276px] lg:w-[481px] lg:h-[476px] ${
                data.id === 2 ? 'lg:order-2' : 'lg:order-1'
              }`}
            />
            <div className={`${data.id === 2 ? 'lg:order-1' : 'lg:order-2'}`}>
              <h3 className='text-[25px] lg:text-[40px] leading-[38px] font-medium md:font-extrabold max-md:mt-[10px]'>
                {data.title}
              </h3>
              <p className='pt-[30px] pb-[32px]  lg:py-[30px] text-secondary-500 text-base lg:text-lg font-light lg:font-normal lg:w-[40vw]'>
                {data.paragraph}
              </p>
              <ul>
                <li className='text-base lg:text-lg font-light lg:font-normal text-secondary-600 flex gap-[12px] items-start justify-start lg:w-[40vw]'>
                  <img
                    src={checkIcon}
                    alt='grain consult'
                    className='w-[28px] h-[28px]'
                  />
                  {data.listOne}
                </li>
                <li className='py-[20px] text-base lg:text-lg font-light lg:font-normal text-secondary-600 flex gap-[12px] items-start justify-start lg:w-[40vw]'>
                  <img
                    src={checkIcon}
                    alt='grain consult'
                    className='w-[28px] h-[28px]'
                  />
                  {data.listTwo}
                </li>
                <li className='text-base lg:text-lg font-light lg:font-normal text-secondary-600 mb-[32px] flex gap-[12px] items-start justify-start lg:w-[40vw]'>
                  <img
                    src={checkIcon}
                    alt='grain consult'
                    className='w-[28px] h-[28px]'
                  />
                  {data.listThree}
                </li>
              </ul>
              <Button
                heading='Learn more'
                className=' text-primary-100 border-primary-100 w-[164px]'
                greenArrowProp
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UnlockYourPotential;
