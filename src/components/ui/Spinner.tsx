import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-4 w-4 border-2';
      case 'lg':
        return 'h-12 w-12 border-4';
      case 'md':
      default:
        return 'h-8 w-8 border-3';
    }
  };

  const sizeClasses = getSizeClasses();

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses} animate-spin rounded-full border-t-transparent border-primary-500`}></div>
    </div>
  );
};

export default Spinner; 