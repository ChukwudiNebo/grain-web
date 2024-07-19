import React from 'react';
import { Link } from 'react-router-dom';
import { useIcons } from '../../../../hooks/useIcons';

const ExpertsBehindPmagWorkshop = () => {
  const {
    expert1,
    expert2,
    expert3,
    expert4,
    expert5,
    expert6,
    expert7,
    expert8,
    expert9,
    expert10,
  } = useIcons();
  const experts = [
    {
      id: 1,
      img: expert1,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 2,
      img: expert2,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 3,
      img: expert3,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 4,
      img: expert4,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 5,
      img: expert5,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 6,
      img: expert6,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 7,
      img: expert7,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 8,
      img: expert8,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 9,
      img: expert9,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
    {
      id: 10,
      img: expert10,
      name: 'Amélie Laurent',
      title: 'Founder & CEO',
      LinkedInProfileLink: '',
      facebookProfileLink: '',
      twitterProfileLink: '',
    },
  ];
  return (
    <div className='bg-white py-[125px]'>
      <div className='container'>
        <div className='mx-auto w-[80%] text-[64px] leading-[73px] font-extrabold text-primary-600 text-center mb-[64px]'>
          Meet the Experts Behind PMAG Workshops
        </div>
        <div className='grid grid-cols-5 items-center gap-x-[56px] gap-y-[77px]'>
          {experts.map((profile, index) => (
            <div key={index} className='flex flex-col items-center'>
              <img src={profile.img} alt='grain-consult' className='mx-auto' />
              <h5 className='text-primary-600 mt-[20px] mb-[2px] text-lg font-medium'>{profile.name}</h5>
              <p className='text-tertiary-100 text-base'>{profile.title}</p>
              <div className='mt-[16px]'>
                <Link to=''>
                  <img src='' alt='' />
                </Link>
                <Link to=''>
                  <img src='' alt='' />
                </Link>
                <Link to=''>
                  <img src='' alt='' />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpertsBehindPmagWorkshop;
