import React, { useState } from 'react';
import Input from '../../atoms/input/Input';
import { Link } from 'react-router-dom';
import Button from '../../atoms/button/Button';
import SocialMediaIcons from '../../molecules/social-media-icons/SocialMediaIcons';

const ContactUsForm = () => {
  const [formField, setFormfield] = useState<{
    email: string;
    lastName: string;
    firstName: string;
    website: string;
    phone: string;
  }>({
    email: '',
    lastName: '',
    firstName: '',
    website: '',
    phone: '',
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormfield((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  return (
    <div className='bg-white pt-[112px] pb-[144px]'>
      <div className='container flex gap-[64px]'>
        <div>
          <div className='border border-[#E9E9E9] py-[40px] px-[48px] rounded-lg md:w-[576px] w-full flex flex-col gap-y-[24px]'>
            <div className='flex flex-col md:flex-row items-start justify-between'>
              <span className='flex flex-col gap-y-[6px]'>
                <label className='text-base font-medium text-primary-800'>
                  First Name
                </label>
                <Input
                  placeholderText={'First name'}
                  name='firstName'
                  value={formField.firstName}
                  onChange={handleChange}
                  className='contactUs-input py-[10px] px-[14px] md:w-[224px] w-full'
                />
              </span>
              <span className='flex flex-col gap-y-[6px]'>
                <label className='text-base font-medium text-primary-800'>
                  Last Name
                </label>
                <Input
                  placeholderText={'Last name'}
                  name='lastName'
                  value={formField.lastName}
                  onChange={handleChange}
                  className='contactUs-input py-[10px] px-[14px] md:w-[224px] w-full'
                />
              </span>
            </div>
            <span className='flex flex-col gap-y-[6px]'>
              <label className='text-base font-medium text-primary-800'>
                Email
              </label>
              <Input
                placeholderText={'you@company.com'}
                name='email'
                value={formField.email}
                onChange={handleChange}
                className='contactUs-input py-[10px] px-[14px] w-full'
              />
            </span>
            <span className='flex flex-col gap-y-[6px]'>
              <label className='text-base font-medium text-primary-800'>
                Phone number
              </label>
              <Input
                placeholderText={'+234 (555) 000-0000'}
                name='phone'
                value={formField.phone}
                onChange={handleChange}
                className='contactUs-input py-[10px] px-[14px] w-full'
              />
            </span>
            <span className='flex flex-col gap-y-[6px]'>
              <label className='text-base font-medium text-primary-800'>
                Website
              </label>
              <Input
                placeholderText={'Insert website URL'}
                name='website'
                value={formField.website}
                onChange={handleChange}
                className='contactUs-input py-[10px] px-[14px] w-full'
              />
            </span>
            <div className='mt-[20px]'>
              <p className='text-secondary-200 text-base mb-[32px]'>
                We look forward to seeing you at our workshops
              </p>
              <Button
                heading='Send message'
                className='w-full text-white bg-[#608030]'
              />
            </div>
          </div>
        </div>
        <div className='w-[576px]'>
          {/* flex flex-col justify-between */}
          <div className='border border-[#EFEFEF] px-[17px] py-[36px] rounded-lg'>
            <h6 className='text-xl font-medium text-primary-600'>
              Frequently Asked Questions
            </h6>
            <p className='text-base text-secondary-400 font-normal mt-[8px] mb-[20px]'>
              Find answers to commonly asked questions about our product or
              service in our comprehensive FAQ section.
            </p>
            <Link
              to='questions'
              className='underline text-[#779A3E] underline-offset-[3px]'
            >
              See All Questions
            </Link>
          </div>
          <div className='mt-[163px] px-[17px]'>
            <p className='text-primary-600 text-xl font-medium w-[80%] '>
              Follow us on social media for the latest updates and insights
            </p>
            <div className='mt-[24px]'>
              <SocialMediaIcons />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsForm;
