import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';

const PrivacyPolicy = () => {
  return (
    <>
      <LayoutWrapper>
        <div className='bg-white'>
          <HeroBG header='Privacy Policy' />
          <div className='container mt-[27px] mx-auto md:max-w-[730px]'>
            <p className='text-lg font-normal text-secondary-200'>
              At GRAIN Consulting, we value your privacy and are committed to
              protecting your personal information. This privacy policy explains
              how we collect, use, and disclose information when you visit our
              website or use our services.
            </p>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                What information do we collect?
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  Contact information (name, email, phone number)
                </p>
                <p className='text-lg'>
                  - Information provided through our contact form or email
                  inquiries
                </p>
                <p className='text-lg'>
                  - Website usage data (cookies, IP addresses, browser type)
                </p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                How do we use your information?
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  Respond to your inquiries and provide services
                </p>
                <p className='text-lg'>- Improve our website and services</p>
                <p className='text-lg'>
                  - Send newsletters and updates (if you opt-in)
                </p>
                <p className='text-lg'>- Comply with legal obligations</p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Do we use cookies and other tracking technologies?
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  Pharetra morbi libero id aliquam elit massa integer tellus.
                  Quis felis aliquam ullamcorper porttitor. Pulvinar ullamcorper
                  sit dictumst ut eget a, elementum eu. Maecenas est morbi
                  mattis id in ac pellentesque ac.
                </p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Information Sharing
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  We do not sell or share your information with third parties
                </p>
                <p className='text-lg'>
                  - We may share information with partners or contractors to
                  provide services
                </p>
                <p className='text-lg'>
                  - We may disclose information in response to legal requests or
                  to protect our rights
                </p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Data Security
              </h5>
              <div className='pl-[16px] text-lg font-normal text-secondary-200'>
                <ul style={{ listStyleType: 'disc' }}>
                  <li className='text-lg'>
                    We implement appropriate security measures to protect your
                    information
                  </li>
                  <li className='text-lg'>Our website uses SSL encryption</li>
                </ul>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Your Rights
              </h5>
              <div className='pl-[16px] text-lg font-normal text-secondary-200'>
                <ul style={{ listStyleType: 'disc' }}>
                  <li className='text-lg'>
                    You have the right to access, correct, or delete your
                    information
                  </li>
                  <li className='text-lg'>
                    You have the right to opt-out of marketing communications
                  </li>
                </ul>
              </div>
            </div>
            {/*  */}
            <div className='pb-[96px]'>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Changes to This Policy
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  - We may update this policy from time to time
                </p>
                <p className='text-lg'>
                  - We will notify you of significant changes
                </p>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </>
  );
};

export default PrivacyPolicy;
