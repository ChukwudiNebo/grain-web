import React, { ChangeEvent } from 'react';
import { useIcons } from '../../../../hooks/useIcons';

interface InputProp {
  placeholderText: string;
  disabled?: boolean;
  className?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  value?: string | number | readonly string[];
  name?: string;
  img?: string;
}

const Input = ({
  placeholderText,
  disabled,
  className,
  onChange,
  value,
  name,
  img,
}: InputProp) => {
  const { yellowArrow } = useIcons();
  const classNames = [className].join(' ').trim();
  return (
    <div className='flex items-center'>
      <input
        aria-label='input'
        className={classNames}
        name={name}
        onChange={onChange}
        placeholder={placeholderText}
        type='text'
        value={value}
        // onFocus={onFocus}
        disabled={disabled}
      />
      <span className='relative left-[-41px]'>
        {img && <img src={yellowArrow} alt='grain consultant' />}
      </span>
    </div>
  );
};

export default Input;
