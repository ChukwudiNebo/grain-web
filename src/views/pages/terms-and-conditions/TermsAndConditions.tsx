import React from 'react';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';

const TermsAndConditions = () => {
  return (
    <>
      <LayoutWrapper>
        {' '}
        <div className='bg-white'>
          <HeroBG header='Terms and Conditions ' />
          <div className='container mt-[27px] mx-auto md:max-w-[730px]'>
            <p className='text-lg font-normal text-secondary-200'>
              These Terms and Conditions ("Terms") govern your use of the GRAIN
              Consulting website (the "Website") and our services (the
              "Services"). By using the Website or Services, you agree to be
              bound by these Terms. If you do not agree to these Terms, please
              do not use the Website or Services.
            </p>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Use of the Website
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  <b>Permitted Use:</b> You may only use the Website for lawful
                  purposes and in accordance with these Terms. You must not use
                  the Website to harm others or to violate our rights or the
                  rights of others.
                </p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Prohibited Use: You must not
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  Use the Website to engage in any illegal, fraudulent, or
                  unauthorized activities
                </p>
                <p className='text-lg'>
                  - Modify, adapt, or hack the Website or modify another website
                  to falsely imply that it is associated with us
                </p>
                <p className='text-lg'>
                  - Use any robot, spider, or other automated device to access
                  or use the Website
                </p>
                <p className='text-lg'>
                  - Take any action that imposes an unreasonable or
                  disproportionately large load on the Website or our
                  infrastructure
                </p>
                <p className='text-lg'>
                  - Use the Website to transmit or store any virus, worm, or
                  other harmful code
                </p>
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
                Account Security
              </h5>
              <div className='text-lg font-normal text-secondary-200'>
                <p className='text-lg'>
                  You are responsible for maintaining the security of your
                  account and password. We will not be liable for any loss or
                  damage resulting from your failure to maintain adequate
                  account security.
                </p>
              </div>
            </div>
            {/*  */}
            <div>
              <h5 className='mt-[40px] text-2xl mb-[20px] text-secondary-200 font-medium'>
                Intellectual Property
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

export default TermsAndConditions;
