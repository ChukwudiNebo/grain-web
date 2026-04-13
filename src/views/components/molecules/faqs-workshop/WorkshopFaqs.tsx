import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const WorkshopFaqs = () => {
  const { workshopFaqs, registationFaqs, paymentFaqs } = useIcons();
  const workshopArr = [
    {
      id: 1,
      heading: 'What is the workshop format ?',
      paragraph:
        'Our workshops are interactive, with a mix of presentations, group discussions, case studies, and exercises',
    },
    {
      id: 2,
      heading: 'What materials are provided ?',
      paragraph:
        'Participants receive comprehensive workshop materials, including a manual, slides, and additional resources.',
    },
    {
      id: 3,
      heading: 'What is the cancellation policy ?',
      paragraph:
        ' Please refer to our website for our cancellation and refund policy',
    },
    {
      id: 4,
      heading: 'How do I register for a workshop ?',
      paragraph:
        'Simply fill out our online registration form and pay the registration fee',
    },
    {
      id: 5,
      heading: 'What is the deadline for registration ?',
      paragraph:
        'Please check our website for specific deadlines for each workshop',
    },
    {
      id: 6,
      heading: 'Can I cancel my registration ?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 7,
      heading: 'Can I substitute someone else in my place?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 8,
      heading: ' How do I know if my registration is confirmed?',
      paragraph:
        'You will receive a confirmation email with workshop details and logistics',
    },
  ];
  const registrationArr = [
    {
      id: 1,
      heading: 'How do I register for a workshop/event?',
      paragraph:
        'To register, simply click on the "Register" button on our website, fill out the registration form, and submit your payment',
    },
    {
      id: 2,
      heading: 'What information do I need to provide to register?',
      paragraph:
        'Please provide your name, email address, phone number, and any other requireddetails as specified on the registration form.',
    },
    {
      id: 3,
      heading: 'Can I register multiple people at once?',
      paragraph:
        'Yes, you can register multiple people at once by filling out the registration form foreach individual or by contacting our customer service team for assistance',
    },
    {
      id: 4,
      heading: 'Can I register offline?',
      paragraph:
        'Yes, you can download the registration form from our website, fill it out, and email or fax it back to us with your payment details',
    },
    {
      id: 5,
      heading: 'How will I know if my registration is confirmed?',
      paragraph:
        'You will receive a confirmation email with a registration ID and details about theworkshop/event.',
    },
    {
      id: 6,
      heading: 'Can I cancel my registration ?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 7,
      heading: 'Can I substitute someone else in my place?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 8,
      heading: ' How do I know if my registration is confirmed?',
      paragraph:
        'You will receive a confirmation email with workshop details and logistics',
    },
  ];

  const paymentArr = [
    {
      id: 1,
      heading: 'What payment methods do you accept?',
      paragraph:
        'We accept credit/debit cards (Visa, Mastercard, Amex), bank transfers, and checks (in some cases).',
    },
    {
      id: 2,
      heading: 'Is my payment secure?',
      paragraph:
        'Yes, our payment gateway is secure and encrypted to ensure your payment details are protected.',
    },
    {
      id: 3,
      heading: 'Can I get a refund if I cancel my registration?',
      paragraph:
        ' Please refer to our cancellation and refund policy (insert link or provide details)',
    },
    {
      id: 4,
      heading: 'Can I pay in installments?',
      paragraph:
        'Yes, we offer installment payment plans for some workshops/events. Please contact our customer service team for more information',
    },
    {
      id: 5,
      heading: 'What if I encounter issues during payment',
      paragraph:
        'Please contact our customer service team immediately, and we will assist you in resolving the issue.',
    },
    {
      id: 6,
      heading: 'Can I cancel my registration ?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 7,
      heading: 'Can I substitute someone else in my place?',
      paragraph:
        'Yes, please see our registration policy for details on cancellations and refunds.',
    },
    {
      id: 8,
      heading: 'How do I know if my registration is confirmed?',
      paragraph:
        'You will receive a confirmation email with workshop details and logistics',
    },
  ];
  return (
    <div className='bg-white pt-[64px] pb-[96px]'>
      <div className='container'>
        {' '}
        <div>
          <div className='flex items-center justify-start gap-[20px]'>
            <img
              src={workshopFaqs}
              alt='grain-consult'
              className='w-[72px] h-[56px]'
            />
            <p className='text-3xl text-primary-600 font-bold'>Workshop</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[32px] gap-y-[64px] mt-[30px]'>
            {workshopArr.map((data, index) => (
              <div key={index} className='w-[99.8%]'>
                <h5 className='text-primary-600 text-lg font-medium'>
                  {data.heading}
                </h5>
                <p className='text-base text-tertiary-200 mt-[8px]'>
                  {data.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className='py-[64px]'>
          <div className='flex items-center justify-start gap-[20px]'>
            <img
              src={registationFaqs}
              alt='grain-consult'
              className='w-[72px] h-[56px]'
            />
            <p className='text-3xl text-primary-600 font-bold'>Registration</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[32px] gap-y-[64px] mt-[30px]'>
            {registrationArr.map((data, index) => (
              <div key={index} className='w-[99.8%]'>
                <h5 className='text-primary-600 text-lg font-medium'>
                  {data.heading}
                </h5>
                <p className='text-base text-tertiary-200 mt-[8px]'>
                  {data.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className=''>
          <div className='flex items-center justify-start gap-[20px]'>
            <img
              src={paymentFaqs}
              alt='grain-consult'
              className='w-[72px] h-[56px]'
            />
            <p className='text-3xl text-primary-600 font-bold'>Payment</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[32px] gap-y-[64px] mt-[30px]'>
            {paymentArr.map((data, index) => (
              <div key={index} className='w-[99.8%]'>
                <h5 className='text-primary-600 text-lg font-medium'>
                  {data.heading}
                </h5>
                <p className='text-base text-tertiary-200 mt-[8px]'>
                  {data.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkshopFaqs;
