import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

const PmagCurriculum = () => {
  const { redCheckIcon, researchIcon } = useIcons();
  const researchActivityData = [
    {
      id: 1,
      title: 'Research Services',
      list: [
        'Custom research projects tailored to your business needs',
        'Industry analysis and market research',
        'Competitive intelligence and competitor analysis',
        'Consumer research and insights',
      ],
    },
    {
      id: 2,
      title: 'Research Services',
      list: [
        'Business strategy development and implementation',
        'Market entry and expansion strategies',
        'Innovation and entrepreneurship advisory',
        'Change management and organizational development',
      ],
    },
    {
      id: 3,
      title: 'Training and Development',
      list: [
        'Workshops and training programs on business strategy, innovation, and leadership',
        'Executive coaching and mentoring',
        'Team building and organizational development programs',
      ],
    },
    {
      id: 4,
      title: 'Events and Conferences',
      list: [
        'Industry conferences and seminars',
        'Thought leadership events and roundtable discussions',
        'Networking events and business matchmaking',
      ],
    },
    {
      id: 5,
      title: 'Publications',
      list: [
        'Grain Report: A quarterly publication on business trends and insights',
        'Grain Insights: A monthly newsletter on industry news and analysis',
        'Grain Research Papers: In-depth research papers on various business topics',
      ],
    },
    {
      id: 6,
      title: 'Research Areas',
      list: [
        'Business Environment and Dynamics',
        'Industry Trends and Analysis',
        'Market Research and Insights',
        'Competitive Intelligence and Strategy',
        'Innovation and Entrepreneurship',
      ],
    },
  ];
  return (
    <div className='bg-white'>
      <div className='container'>
        <h4
          className='text-secondary-200 text-center text-[50px] leading-[44px] font-extrabold pt-[80px] pb-[47px]'
        >
          Curriculum
        </h4>
        <p className='text-tertiary-400 text-center text-lg w-[80%] mx-auto mb-[79px]'>
          Our workshops are tailored to meet the needs of project managers, team
          leaders, and professionals seeking to enhance their project management
          skills. Through interactive sessions, case studies, and group
          discussions, participants will gain a comprehensive understanding of
          project management principles, agile methodologies, and leadership
          techniques. Our expert trainers will guide you through real-world
          examples, providing actionable insights and tools to tackle complex
          project challenges.
        </p>
        <div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[41px] gap-y-[79px] pb-[197px]'>
            {researchActivityData.map((data, index) => (
              <div key={index} className='w-[100%]'>
                <img
                  src={researchIcon}
                  alt='grain consult'
                  className='w-[334px] h-[229px]'
                />
                <h4 className='text-primary-600 text-2xl font-medium my-[32px]'>
                  {data.title}
                </h4>
                {data.list && (
                  <p className='text-secondary-200 text-lg font-normal'>
                    {' '}
                    {data.list.map((item, idx) => (
                      <span
                        key={idx}
                        style={{
                          // display: 'block',
                          textIndent: '-0.1em',
                          // paddingLeft: '1.5em',
                        }}
                        className='pb-[16px] flex items-start justify-start text-sm w-[90%]'
                      >
                        <img
                          src={redCheckIcon}
                          alt='grain consult'
                          className='w-[24px] h-[24px] mr-2'
                        />{' '}
                        {item}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PmagCurriculum;
