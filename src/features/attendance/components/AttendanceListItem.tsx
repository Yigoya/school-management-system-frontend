import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Attendance } from '../../../types/attendance';
import AttendanceStatusBadge from './AttendanceStatusBadge';

interface AttendanceListItemProps {
  attendance: Attendance;
}

const AttendanceListItem: React.FC<AttendanceListItemProps> = ({ attendance }) => {
  const { t } = useTranslation();

  // Get the first letter of student name or id as fallback
  const studentInitial = attendance.student?.user?.profile?.firstName?.charAt(0) || 
                        attendance.studentId.charAt(0) || 'S';
  
  // Get student display name
  const studentName = attendance.student?.user?.profile ? 
    `${attendance.student.user.profile.firstName || ''} ${attendance.student.user.profile.lastName || ''}`.trim() : 
    t('unknownStudent');

  // Get course display name (handling potential translation object)
  const courseName = typeof attendance.course?.name === 'string' ? 
    attendance.course.name : 
    t('unknownCourse');

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="h-10 w-10 flex-shrink-0">
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-lg text-gray-600">
                {studentInitial}
              </span>
            </div>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {studentName}
            </div>
            <div className="text-sm text-gray-500">
              ID: {attendance.studentId}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">
          {courseName}
        </div>
        <div className="text-sm text-gray-500">
          {t('courseCode')}: {attendance.course?.code || '-'}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">
          {new Date(attendance.date).toLocaleDateString()}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <AttendanceStatusBadge status={attendance.status} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <Link
          to={`/attendance/${attendance.id}/edit`}
          className="text-primary-600 hover:text-primary-900 mr-4"
        >
          {t('edit')}
        </Link>
        <Link
          to={`/attendance/${attendance.id}`}
          className="text-primary-600 hover:text-primary-900"
        >
          {t('view')}
        </Link>
      </td>
    </tr>
  );
};

export default AttendanceListItem; 