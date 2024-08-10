import React from 'react';
import { useIcons } from '../../../../hooks/useIcons';

interface Props {
  heading: string;
  className?: string;
  onClick?: () => void;
  whiteArrowProp?: boolean;
  greenArrowProp?: boolean;
}

const Button = ({
  heading,
  className,
  onClick,
  whiteArrowProp,
  greenArrowProp,
}: Props) => {
  const { buttonArrow, whiteArrow } = useIcons();
  return (
    <button
      className={`${className} rounded-[50px] text-sm md:text-base flex items-center justify-center gap-[10px] border h-[52px] font-light md:font-medium`}
      onClick={onClick}
    >
      <p>{heading}</p>
      {greenArrowProp && (
        <img
          src={buttonArrow}
          alt='grain consultant'
          className='w-[18px] h-[12px]'
        />
      )}
      {whiteArrowProp && (
        <img
          src={whiteArrow}
          alt='grain consultant'
          className='w-[18px] h-[18px]'
        />
      )}
    </button>
  );
};

export default Button;
