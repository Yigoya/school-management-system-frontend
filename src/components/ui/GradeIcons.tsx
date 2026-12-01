// ... existing code ...
export const GradeBadgeIcon: React.FC<{
  grade: number,
  size?: 'sm' | 'md' | 'lg',
  showText?: boolean,
  className?: string
}> = ({ grade, size = 'md', showText = false, className = '' }) => {
  const sizeClass = {
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-10 w-10 text-base',
  }[size];

  let bgColor = '';
  if (grade >= 90) bgColor = 'bg-green-100 text-green-800';
  else if (grade >= 80) bgColor = 'bg-blue-100 text-blue-800';
  else if (grade >= 70) bgColor = 'bg-yellow-100 text-yellow-800';
  else if (grade >= 60) bgColor = 'bg-orange-100 text-orange-800';
  else bgColor = 'bg-red-100 text-red-800';

  return (
    <div className={`${sizeClass} rounded-full flex items-center justify-center font-semibold ${bgColor} ${className}`}>
      {showText ? 
        <span>{Math.round(grade)}%</span> : 
        <span>{Math.round(grade)}</span>
      }
    </div>
  );
};
// ... existing code ...