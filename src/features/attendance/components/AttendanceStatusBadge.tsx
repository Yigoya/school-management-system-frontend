import React from 'react';
import { AttendanceStatus } from '../../../types/attendance';

interface AttendanceStatusBadgeProps {
  status: AttendanceStatus;
}

const AttendanceStatusBadge: React.FC<AttendanceStatusBadgeProps> = ({ status }) => {
  const getStatusConfig = (status: AttendanceStatus) => {
    switch (status) {
      case 'PRESENT':
        return {
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          label: 'Present'
        };
      case 'ABSENT':
        return {
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          label: 'Absent'
        };
      case 'LATE':
        return {
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          label: 'Late'
        };
      case 'EXCUSED':
        return {
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-800',
          label: 'Excused'
        };
      default:
        return {
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          label: 'Unknown'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor}`}>
      {config.label}
    </span>
  );
};

export default AttendanceStatusBadge; 