import { FC, ReactNode } from 'react';

interface CircularProgressProps {
  value: number;
  maxValue?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
  label?: string | ReactNode;
  className?: string;
}

const CircularProgress: FC<CircularProgressProps> = ({
  value,
  maxValue = 100,
  size = 120,
  strokeWidth = 8,
  color = '#1d4ed8',
  backgroundColor = '#e2e8f0',
  label,
  className = ''
}) => {
  // Calculate percentage
  const percentage = Math.min(Math.max(0, (value / maxValue) * 100), 100);
  
  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Background circle */}
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      
      {/* Label or custom content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {typeof label === 'string' ? (
          <>
            <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
            {label && <span className="text-xs text-gray-600 mt-1">{label}</span>}
          </>
        ) : (
          label
        )}
      </div>
    </div>
  );
};

export default CircularProgress; 