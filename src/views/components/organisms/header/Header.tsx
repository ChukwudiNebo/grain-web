import React, { useState } from 'react';
import { MenuIcon, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useIcons } from '../../../../hooks/useIcons';

const Header = () => {
  const [open, setOpen] = useState(false);
  const { logo, mobileLogo } = useIcons();
  const handleClick = () => {
    setOpen(!open);
  };

  const routes = [
    {
      title: 'Expertise',
      to: '/expertise',
    },
    {
      title: 'Insights',
      to: '/insights',
    },
    {
      title: 'PMAG Workshop',
      to: '/pmag-workshop-empowerment',
    },
    { title: 'Research', to: '/research' },
    { title: 'Contact', to: '/contact-us' },
  ];
  return (
    <>
      {' '}
      <header className='w-full font-light'>
        <div className='container flex items-center py-4 justify-between w-full'>
          <Link to={'/'} className='w-max'>
            <span className='hidden md:block'>
              <img src={logo} alt='logo' className='w-full h-[44px]' />
            </span>
            <span className='md:hidden'>
              <img
                src={mobileLogo}
                alt='logo'
                className='w-[190px] md:w-[229px] md:h-[44px] h-[56px]'
              />
            </span>
          </Link>
          <div className='flex items-center'>
            <nav className='flex items-center lg:gap-[50px] md:gap-6 gap-4 max-md:hidden text-sm'>
              <Link
                to={'/about-us'}
                className='max-lg:hidden hover:text-[#0b7723] font-light'
              >
                About Us
              </Link>
              {routes.map((route) => (
                <Link
                  to={route.to}
                  key={route.to}
                  className='hover:text-[#0b7723] font-light '
                  // className={`${route.title === "Inititaives" && "flex items-center gap-[8px]"}`}
                >
                  {route.title}
                  {/* <div>
                    {route.title === "Inititaives" && <ChevronDown width={16} height={16} />}
                  </div> */}
                </Link>
              ))}
            </nav>
            {/* 
            <Link to={'/'}>
              <button className='max-md:hidden hover:text-white lg:w-[127px] w-[127px] text-base'>
                search
              </button>
            </Link> */}
          </div>
          <button
            type='button'
            onClick={handleClick}
            className={`md:hidden flex text-white `}
          >
            <MenuIcon size={50} strokeWidth={2.3} width={30} />
          </button>
          {open && (
            <div className='bg-slate/5 z-40 fixed top-0 left-0 w-full h-screen'>
              <nav className='relative flex flex-col items-center lg:gap-[77px] md:gap-10 gap-6 w-full bg-primary-700 pb-16 h-screen justify-center'>
                <button
                  type='button'
                  onClick={handleClick}
                  className={`absolute top-6 right-4`}
                >
                  {' '}
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='#fff'
                    viewBox='0 0 24 24'
                    strokeWidth={1.5}
                    stroke='currentColor'
                    className='w-8 h-8 text-white border rounded-full p-1 '
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M6 18L18 6M6 6l12 12'
                    />
                  </svg>
                </button>
                <Link to={'/about-us'}>About Us</Link>
                {routes.map((route) => (
                  <Link to={route.to} key={route.to} className='text-white font-light'>
                    {route.title}
                  </Link>
                ))}
                {/* <Link to={'/'} className='text-white'>
                  search
                </Link> */}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
