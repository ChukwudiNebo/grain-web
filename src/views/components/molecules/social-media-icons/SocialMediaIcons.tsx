import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';
import { Link } from 'react-router-dom';

const SocialMediaIcons = () => {
  const { twitter, linkedIn, facebook } = useIcons();
  const socials = [
    { icon: twitter, name: 'Twitter', url: '#' },
    { icon: linkedIn, name: 'LinkedIn', url: '#' },
    { icon: facebook, name: 'Facebook', url: '#' },
  ];
  return (
    <div>
      {' '}
      <div className='flex items-center gap-3'>
        {socials.map(({ name, icon, url }) => (
          <Link to={url} key={name}>
            <span className='sr-only'>{name}</span>
            <img src={icon} alt={name} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SocialMediaIcons;
