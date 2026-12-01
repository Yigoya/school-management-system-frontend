import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Student } from '../../../services/api/studentApi';
import { GraduationCapIcon } from '../../../components/ui/StudentIcons';

interface StudentAcademicProgressProps {
  student: Student;
}

const StudentAcademicProgress: React.FC<StudentAcademicProgressProps> = ({ student }) => {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('academicProgress')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('academicProgressDescription')}
        </p>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
          <GraduationCapIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
          <h4 className="text-md font-medium text-gray-900">
            {t('currentProgress')}
          </h4>
        </div>
        
        <div className="p-6 text-center">
          <GraduationCapIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t('academicDataComingSoon')}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            {t('academicDataComingSoonDescription')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentAcademicProgress; 