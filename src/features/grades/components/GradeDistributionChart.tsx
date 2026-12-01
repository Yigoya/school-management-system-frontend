import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { GradeDistribution } from '../../../types/grade';

interface GradeDistributionChartProps {
  distribution: GradeDistribution;
  title?: string;
  className?: string;
}

const GradeDistributionChart = ({ 
  distribution, 
  title, 
  className = ''
}: GradeDistributionChartProps) => {
  const { t } = useTranslation();
  const chartRef = useRef<HTMLDivElement>(null);

  // Calculate the total number of grades
  const total = Object.values(distribution).reduce((acc: number, value: number) => acc + value, 0);

  // Calculate the percentage for each grade range
  const getPercentage = (value: number) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  };

  // Calculate the visual width for each bar
  const getBarWidth = (value: number) => {
    if (total === 0) return '0%';
    return `${Math.max(getPercentage(value), 3)}%`;
  };

  // Grade range colors
  const getBarColor = (range: string) => {
    switch (range) {
      case '90-100': return 'bg-green-500';
      case '80-89': return 'bg-blue-500';
      case '70-79': return 'bg-yellow-500';
      case '60-69': return 'bg-orange-500';
      default: return 'bg-red-500';
    }
  };

  // Grade letter equivalent
  const getGradeLetter = (range: string) => {
    switch (range) {
      case '90-100': return 'A';
      case '80-89': return 'B';
      case '70-79': return 'C';
      case '60-69': return 'D';
      default: return 'F';
    }
  };

  // Prepare distribution data for rendering
  const distributionData = [
    { range: '90-100', count: distribution['90-100'] },
    { range: '80-89', count: distribution['80-89'] },
    { range: '70-79', count: distribution['70-79'] },
    { range: '60-69', count: distribution['60-69'] },
    { range: '0-59', count: distribution['0-59'] },
  ];

  return (
    <div className={`bg-white rounded-lg shadow-sm p-4 ${className}`}>
      {title && <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>}
      
      <div ref={chartRef} className="space-y-3">
        {total === 0 ? (
          <div className="text-center text-gray-500 py-6">{t('noDataAvailable')}</div>
        ) : (
          distributionData.map(({ range, count }) => (
            <div key={range} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-2 text-sm font-medium text-gray-600">
                {range} <span className="text-xs">({getGradeLetter(range)})</span>
              </div>
              <div className="col-span-8 h-6 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getBarColor(range)} rounded-full flex items-center justify-end pr-2`}
                  style={{ width: getBarWidth(count) }}
                >
                  {getPercentage(count) > 5 && (
                    <span className="text-xs font-medium text-white">{getPercentage(count)}%</span>
                  )}
                </div>
              </div>
              <div className="col-span-2 text-sm text-gray-600 text-right">
                {count} {t('students')}
              </div>
            </div>
          ))
        )}
      </div>
      
      {total > 0 && (
        <div className="mt-4 text-sm text-gray-600 text-right">
          {t('total')}: {total} {t('students')}
        </div>
      )}
    </div>
  );
};

export default GradeDistributionChart; 