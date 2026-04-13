import React from 'react';

const CommunicationPotential = () => {
  const communicationPotentialData = [
    {
      id: 1,
      //  img:,
      title: 'Media Relations',
      paragraph:
        'Establish and maintain positive relationships with media outlets to enhance your brand visibility and reputation.',
    },
    {
      id: 2,
      title: 'Content Creation',
      paragraph: `Craft compelling and engaging content across various platforms to attract and retain your audience's attention.`,
    },
    {
      id: 3,
      title: 'Brand Positioning',
      paragraph: `Develop strategic positioning strategies to differentiate your brand and resonate with your target audience`,
    },
    {
      id: 4,
      title: 'Crisis Management',
      paragraph: `Proactively manage and mitigate crises to protect your brand's reputation and minimize negative impacts.`,
    },
    {
      id: 5,
      title: 'Advanced Media Strategy',
      paragraph: `Implement cutting-edge media strategies to maximize your reach and impact in today's digital landscape`,
    },
    {
      id: 6,
      title: 'Stakeholder Engagement',
      paragraph:
        'Build meaningful relationships with key stakeholders, including government agencies, communities, and special interest groups, to foster trust and collaboration.',
    },
  ];
  return (
    <section className='pb-[86px] md:pb-[200px] pt-[70px] md:pt-[178px]'>
      <h1 className='mb-[86px] md:mb-[86px] text-[25px] leading-[35px] md:text-[50px] md:leading-[70px] text-center font-extrabold text-white lg:w-[50%] mx-auto'>
        Unlocking Your Communication{' '}
        <span className='text-[#bc9e13]'>Potential</span>
      </h1>
      <div className='container grid grid-cols-1 md:grid-cols-3 gap-y-[34px] md:gap-y-[64px] gap-x-[32px]'>
        {communicationPotentialData.map((data, index) => (
          <div
            key={index}
            className='bg-secondary-700 max-w-fit px-[20px] py-[47px] rounded-[15px]'
          >
            <h6 className='text-center bg-secondary-300 rounded-full w-[48px] mx-auto p-2 text-2xl font-medium'>
              {data.id}
            </h6>
            <h3 className='text-center text-xl mt-[20px] mb-[8px] font-medium lg:font-bold text-secondary-900'>
              {data.title}
            </h3>
            <p className='text-center text-secondary-800 w-[73%] mx-auto font-light'>
              {data.paragraph}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommunicationPotential;
