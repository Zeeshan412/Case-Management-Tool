import React from 'react';
import { SeparatorProps } from '../../types';

export const Separator: React.FC<SeparatorProps> = ({
  orientation = 'horizontal',
  className = '',
  ...props
}) => {
  const orientationClasses = orientation === 'horizontal' 
    ? 'h-[1px] w-full' 
    : 'h-full w-[1px]';

  return (
    <div
      className={`shrink-0 ${orientationClasses} ${className}`}
      role="separator"
      {...props}
    />
  );
};

