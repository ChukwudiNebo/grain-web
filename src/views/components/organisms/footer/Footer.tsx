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
    <section className='bg-[#1A240F] md:pt-[46px] relative'>
      <div className='container'>
        <div className='md:flex md:items-center md:justify-between'>
          <div className='text-primary-900 md:text-[49px] font-black max-w-[40%] md:leading-[54px]'>
            Intrested in PMAG Workshop?
          </div>
          <Button
            heading='Register'
            className=' text-primary-100 border-primary-100 w-[141px]'
            greenArrowProp
          />
        </div>

        <div className='relative md:mt-[46.5px] md:mb-[33px] md:flex md:justify-between'>
          <div>
            <span className='block'>
              <img
                src={logo}
                alt='logo'
                className='w-[140px] md:w-[229px] md:h-[44px] h-[29px]'
              />
            </span>
            <p className='text-sm text-primary-200 md:mt-[32px] max-w-[240px]'>
              At grain consulting we are focused on helping companies and
              leaders inspire positive change. 
            </p>
          </div>
          <div className=' flex flex-col md:flex-row md:gap-[95px]'>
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
              <div className='flex flex-col items-start justify-start gap-[12px] md:gap-[12px] mt-[16px]'>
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
              <p className='md:my-[20px] text-sm max-w-[293px]'>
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
          className='absolute right-0 top-[170px] h-[256px] hidden md:block'
        />
      </div>
      <div className='bg-[#364423] md:py-[15px] md:mb-[20px]'>
        <div className='container flex flex-wrap justify-center items-center md:justify-between max-md:text-center max-md:mb-[59px] max-md:gap-[20px] font-medium text-white'>
          <div className='max-md:order-2 font-normal text-xs'>
            ©{new Date().getFullYear()} GRAIN. All rights reserved.
          </div>
          <div className='flex gap-[16px] items-center max-md:order-1 max-md:justify-center text-xs font-normal'>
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
