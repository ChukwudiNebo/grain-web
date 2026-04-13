import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const UnravelingGlobalEconomic = () => {
  const { expertise } = useIcons();

  const expertiseTraining = [
    {
      id: 1,
      title: 'Stakeholder Relations management',
      paragraph:
        '(with Government, Media , Employees, Communities, Special Interest Groups etc)',
    },
    {
      id: 2,
      title: 'Strategic Business Options',
      paragraph:
        'Stay ahead of the curve with our latest PR insights, industry trends, and relevant topics.',
    },
    {
      id: 3,
      title: 'Brand and Reputation Management',
      paragraph:
        'Stay ahead of the curve with our latest PR insights, industry trends, and relevant topics.',
    },
    {
      id: 4,
      title: 'Development Initiatives',
      paragraph:
        '(Building horizons and aspirations of communities and other groups to achieve more, from a position of pride)',
    },
    {
      id: 5,
      title: 'Bouquet Portfolio',
      paragraph:
        'Stand-alone service programmes are designed to support your competitive advantage in specified need areas through:',
      list: [
        'Media Training (Competence Gap Analysis, Business Environment Awareness and Editorial Agenda development)',
        'Editorial Services (Design, Writing and Editing skills’ programme)',
        'Strategic Media Relations & Visibility management.',
        'Crisis Management',
        'Stakeholder Perception Management',
        'Entrepreneurial Skills & Business Development services.',
        'Issues Management',
      ],
    },
    {
      id: 6,
      title: 'Human Capital development',
      paragraph:
        '(Both in-plant and outdoor services for career-ladder review; knowledge –sharing improvement & workshops for Sector specific application of skills such as',
      list: [
        'Customer Relations',
        'Issues and Trends’ tracking',
        'Community Relations',
        'Brand Issues',
        'Managing Strategic Communication.',
        'Market-based Media Relations.',
        'Reputation Trend',
      ],
    },
    {
      id: 7,
      title: 'Specialized Media Services',
      paragraph:
        '(Including media/public presentation training; strategic market leadership & media customer management),',
    },
  ];
  return (
    <div className='bg-white pt-[192px] pb-[221px]'>
      <div className='container'>
        <div className='flex items-center justify-center gap-[96px]'>
          <div className='text-[36px] leading-[47px] text-primary-600 font-bold w-[90%]'>
            Unraveling Global Economic Dynamics and Customer Aspirations in Our
            Business Realm
          </div>
          <div className='text-secondary-200 text-xl leading-[39px] w-[85%]'>
            The pace of change in the global economy and its historical impact
            on the customer’s aspirations either in the local or international
            market space, define the work we do and our business process. We are
            enthusiastic to translate the necessary level of field research for
            every project we handle into the desired outcome in any of the
            following areas:
          </div>
        </div>
        <div className='mt-[149px] mb-[61px]'>
          <img src={expertise} alt='' />
        </div>
        <h6 className='text-lg font-extrabold md:mb-[71px] border-l-4 border-l-primary-100 w-fit pl-3 text-secondary-200'>
          EXPERTISE
        </h6>
        <div className='grid grid-cols-2 gap-[96px]'>
          {expertiseTraining.map((data, index) => (
            <div key={index} className='w-[100%]'>
              <h4 className='text-primary-600 text-3xl font-medium'>
                {data.title}
              </h4>
              <p className={`text-secondary-200 text-lg font-normal mt-[16px] ${data.list? "mb-[16px]" :"mb-[40px]"}`}>
                {data.paragraph}
              </p>
              {data.list && (
                <p className='text-secondary-200 text-lg font-normal mt-[16px] mb-[40px] '>
                  {' '}
                  {data.list.map((item, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: 'block',
                        textIndent: '-1em',
                        paddingLeft: '1.5em',
                      }}
                      className='pb-[16px]'
                    >
                      {idx + 1}. {item}
                    </span>
                  ))}
                </p>
              )}
              <div className='bg-[#a0422f] h-[3px] w-full rounded-md'></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnravelingGlobalEconomic;
