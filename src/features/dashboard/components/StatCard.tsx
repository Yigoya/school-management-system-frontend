import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'indigo' | 'gray';
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = 'blue',
  trend,
  className = '' 
}: StatCardProps) => {
  const colorClasses = {
    blue: 'bg-blue-700 text-blue-100',
    green: 'bg-green-600 text-green-100',
    amber: 'bg-amber-500 text-amber-100',
    red: 'bg-red-600 text-red-100',
    purple: 'bg-purple-600 text-purple-100',
    indigo: 'bg-indigo-600 text-indigo-100',
    gray: 'bg-gray-700 text-gray-100',
  };

  const bgClass = colorClasses[color];

  return (
    <div className={`rounded-xl shadow-sm overflow-hidden ${className}`}>
      <div className={`${bgClass} p-6`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium opacity-80 mb-1">{title}</p>
            <h3 className="text-3xl font-bold">{value}</h3>
            
            {trend && (
              <div className="flex items-center mt-2">
                <span className={`flex items-center text-sm ${trend.isPositive ? 'text-green-300' : 'text-red-300'}`}>
                  {trend.isPositive ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586l3.293-3.293A1 1 0 0114 7h-2z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414l3.293 3.293A1 1 0 0014 13h-2z" clipRule="evenodd" />
                    </svg>
                  )}
                  {trend.value}%
                </span>
              </div>
            )}
          </div>
          
          {icon && (
            <div className="rounded-full bg-white bg-opacity-20 p-3">
              {icon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard; 