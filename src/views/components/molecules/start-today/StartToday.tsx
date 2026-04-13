import React from 'react';

const StartToday = () => {
  const startTodayData = [
    {
      id: 1,
      title: 'Create an account',
      paragraph:
        'Getting started is super easy. Sign up for a trial period. No card required',
    },
    {
      id: 2,
      title: 'Register online',
      paragraph:
        'Fill out our online registration form with your contact information and workshop selection.',
    },
    {
      id: 3,
      title: 'Choose your workshop',
      paragraph: `Select the workshop you're interested in from our website`,
    },
    {
      id: 4,
      title: 'Check prerequisites',
      paragraph:
        'Make sure you meet any prerequisites or requirements listed for the workshop.',
    },
    {
      id: 5,
      title: 'Pay registration fee',
      paragraph:
        'Pay the registration fee using our secure online payment system.',
    },
    {
      id: 6,
      title: 'Confirm your spot',
      paragraph:
        ' Receive a confirmation email with details about the workshop, including date, time, location, and what to expect',
    },
  ];
  return (
    <section className='pb-[82px] md:pb-[187px] pt-[126px] md:pt-[178px]'>
      <h1 className='mb-[79px] text-[25px] leading-[35px] md:text-[50px] md:leading-[70px] text-center font-extrabold text-white w-[95%] md:w-[70%] mx-auto'>
        Start Today and Register for PMAG{' '}
        <span className='text-[#bc9e13]'>Workshops</span>
      </h1>
      <div className='container grid grid-cols-1 md:grid-cols-3 gap-y-[75px] md:gap-y-[130px]'>
        {startTodayData.map((data, index) => (
          <div key={index}>
            <h6 className='text-center bg-secondary-300 rounded-full w-[48px] mx-auto p-2 text-2xl font-medium'>{data.id}</h6>
            <h3 className='text-center text-xl md:text-2xl my-[12px] text-white font-medium'>{data.title}</h3>
            <p className='text-center text-primary-300 w-[90%] md:w-[75%] mx-auto text-base font-light'>{data.paragraph}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StartToday;
