import React from 'react';
import Button from '../../atoms/button/Button';
import { Link } from 'react-router-dom';
import { useIcons } from '../../../../hooks/useIcons';
import Input from '../../atoms/input/Input';

const Footer = () => {
  const { logo, mobileLogo, rippleFooter } = useIcons();
  const myCompanyData = [
    { id: 1, header: 'About Us', to: '/about-us' },
    { id: 2, header: 'Service', to: '/service' },
    { id: 3, header: 'PMAG Workshop', to: '/pmag-workshop' },
    { id: 4, header: 'Events', to: '/events' },
  ];
  const myResourceData = [
    { id: 1, header: 'Insights', to: '/insights' },
    { id: 2, header: 'Events', to: '/events' },
    { id: 3, header: 'Reports', to: '/reports' },
    { id: 4, header: 'Contact Us', to: '/contact-us' },
    { id: 5, header: 'FAQs', to: '/frequently-asked-questions' },
  ];
  const mySocialsData = [
    { id: 1, header: 'Twitter', to: '/twitter' },
    { id: 2, header: 'Facebook', to: '/facebook' },
    { id: 3, header: 'Instagram', to: '/instagram' },
    { id: 4, header: 'LinkedIn', to: '/linkedin' },
  ];
  return (
    <section className='bg-[#1A240F] pt-[90px] lg:pt-[46px] relative'>
      <div className='container'>
        <div className='flex flex-col md:flex-row md:items-center max-md:gap-y-[35px] md:justify-between'>
          <div className='text-primary-900 text-[35px] md:text-[49px] font-black lg:max-w-[40%] leading-[49px] md:leading-[54px]'>
            Intrested in PMAG Workshop?
          </div>
          <Button
            heading='Register'
            className=' text-primary-100 border-primary-100 w-[141px]'
            greenArrowProp
          />
        </div>

        <div className='relative mt-[67px] lg:mt-[86.5px] my-[33px] flex flex-col lg:flex-row md:justify-between'>
          <div>
            <span className='block'>
              <img
                src={logo}
                alt='logo'
                className='w-[200px] md:w-[229px] md:h-[44px] h-[56px]'
              />
            </span>
            <p className='text-base lg:text-sm text-primary-200 mt-[25px] lg:mt-[32px] md:w-[80%] lg:w-[240px] max-lg:mb-[77px] font-medium'>
              At grain consulting we are focused on helping companies and
              leaders inspire positive change. 
            </p>
          </div>
          <div className=' flex flex-col md:flex-row md:flex-wrap gap-y-[45px] xl:gap-[95px] lg:gap-[55px] md:justify-between'>
            <div>
              <h3 className='text-base font-medium text-primary-300'>
                Company
              </h3>
              <div className='flex flex-col items-start justify-start gap-[12px] md:gap-[12px] mt-[16px]'>
                {myCompanyData.map((data, index) => (
                  <div
                    key={index}
                    className=' text-primary-400 hover:text-[#364423]'
                  >
                    <Link to={data.to}>
                      <div>{data.header}</div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className='text-base font-medium text-primary-300'>
                Resources
              </h3>
              <div className='flex flex-col items-start justify-start gap-[12px] md:gap-[12px] mt-[16px]'>
                {myResourceData.map((data, index) => (
                  <div
                    key={index}
                    className='text-primary-400 hover:text-[#364423]'
                  >
                    <Link to={data.to}>
                      <div>{data.header}</div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className='text-base font-medium text-primary-300'>
                Follow us
              </h3>
              <div className='flex flex-col items-start justify-start gap-[12px] md:gap-[12px] mt-[16px] font-light'>
                {mySocialsData.map((data, index) => (
                  <div
                    key={index}
                    className='text-primary-400 hover:text-[#364423]'
                  >
                    <Link to={data.to}>
                      <div>{data.header}</div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className='hidden md:block text-primary-300'>
              <p className='text-base font-medium'>
                Subscribe to our publications and events
              </p>
              <p className='md:my-[20px] text-sm max-w-[293px] font-light'>
                Enter your email below to subscribe to the RF Media Insights
                newsletter.
              </p>
              <div>
                <Input
                  placeholderText='Enter your email'
                  name='search'
                  className='rounded-[50px] h-[44px] pl-[27px] text-[#464646] text-sm w-[288px] placeholder:text-[#464646] border border-[#D0D5DD]'
                  img='img'
                />
              </div>
            </div>
          </div>
        </div>
        <img
          src={rippleFooter}
          alt='grain consultant'
          className='absolute right-0 top-[200px] h-[256px] hidden xl:block'
        />
      </div>
      <div className='bg-[#364423] py-[43px] md:py-[15px] max-md:mb-[20px] md:mb-[20px]'>
        <div className='container flex flex-wrap justify-start md:items-center md:justify-between md:text-center text-left max-md:gap-[24px] font-light text-white'>
          <div className='font-light text-sm md:text-xs'>
            ©{new Date().getFullYear()} GRAIN. All rights reserved.
          </div>
          <div className='flex gap-[16px] items-center max-md:justify-center md:text-xs font-light text-sm'>
            <Link to={'/terms-and-conditions'}>
              <div>Terms and conditions</div>
            </Link>
            <Link to={'/privacy-policy'}>
              <div>Privacy Policy</div>
            </Link>
            {/* <div>Cookies</div> */}
            <Link to={'/cookies'}>
              <div>Cookies</div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
