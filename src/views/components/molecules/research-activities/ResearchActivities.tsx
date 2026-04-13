import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';
import { Link } from 'react-router-dom';

const ResearchActivities = () => {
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
      {' '}
      <div className='container'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[96px] pb-[197px]'>
          {researchActivityData.map((data, index) => (
            <Link to={`/research/${data.id}`} key={index} className='w-[100%]'>
              <img
                src={researchIcon}
                alt='grain consult'
                className='w-[334px] h-[229px]'
              />
              <h4 className='text-primary-600 text-2xl font-medium my-[32px]'>
                {data.title}
              </h4>
              {data.list && (
                <p className='text-secondary-200 text-lg font-normal '>
                  {' '}
                  {data.list.map((item, idx) => (
                    <span
                      key={idx}
                      style={{
                        // display: 'block',
                        textIndent: '-0.1em',
                        // paddingLeft: '1.5em',
                      }}
                      className='pb-[16px] flex items-start justify-start text-sm'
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
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchActivities;
