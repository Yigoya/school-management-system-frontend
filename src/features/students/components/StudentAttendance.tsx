import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Student } from '../../../services/api/studentApi';
import { AttendanceIcon } from '../../../components/ui/StudentIcons';

interface StudentAttendanceProps {
  student: Student;
}

const StudentAttendance: React.FC<StudentAttendanceProps> = ({ student }) => {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('attendanceRecord')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('attendanceRecordDescription')}
        </p>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
          <AttendanceIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
          <h4 className="text-md font-medium text-gray-900">
            {t('attendanceOverview')}
          </h4>
        </div>
        
        <div className="p-6 text-center">
          <AttendanceIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t('attendanceDataComingSoon')}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            {t('attendanceDataComingSoonDescription')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance; 