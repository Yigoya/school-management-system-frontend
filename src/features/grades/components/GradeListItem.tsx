import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Grade, GradeType } from '../../../types/grade';
import { formatDate } from '../../../utils/dateUtils';

interface GradeListItemProps {
  grade: Grade;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const GradeListItem = ({ grade, onEdit, onDelete }: GradeListItemProps) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Helper function to determine badge color based on percentage
  const getBadgeColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-100 text-green-800';
    if (percentage >= 80) return 'bg-blue-100 text-blue-800';
    if (percentage >= 70) return 'bg-yellow-100 text-yellow-800';
    if (percentage >= 60) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  // Helper function to get grade type label
  const getGradeTypeLabel = (type: GradeType) => {
    const typeLabels = {
      [GradeType.EXAM]: t('exam'),
      [GradeType.QUIZ]: t('quiz'),
      [GradeType.ASSIGNMENT]: t('assignment'),
      [GradeType.PROJECT]: t('project'),
      [GradeType.PARTICIPATION]: t('participation'),
      [GradeType.MIDTERM]: t('midterm'),
      [GradeType.FINAL]: t('final'),
      [GradeType.OTHER]: t('other')
    };
    return typeLabels[type] || type;
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
      <div className="flex items-center space-x-4">
        {/* Grade Type Icon */}
        <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
          {grade.type === GradeType.EXAM && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )}
          {grade.type === GradeType.QUIZ && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {grade.type === GradeType.ASSIGNMENT && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          )}
          {(grade.type === GradeType.PROJECT || grade.type === GradeType.OTHER) && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          )}
          {grade.type === GradeType.PARTICIPATION && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
            </svg>
          )}
          {(grade.type === GradeType.MIDTERM || grade.type === GradeType.FINAL) && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          )}
        </div>

        {/* Student and Course Info */}
        <div>
          <h3 className="font-medium text-gray-900">
            {grade.student?.user.profile.firstName} {grade.student?.user.profile.lastName} 
            <span className="mx-2 text-gray-400">•</span>
            <span className="text-sm text-gray-600">
              {grade.course?.code}
              {grade.exam && ` - ${grade.exam.title}`}
            </span>
          </h3>
          <div className="flex mt-1 text-sm">
            <span className="text-gray-500 mr-3">{getGradeTypeLabel(grade.type)}</span>
            <span className="text-gray-500">{formatDate(grade.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Grade Value */}
        <div className="text-right">
          <div className="font-medium text-gray-900">{grade.value}/{grade.outOf}</div>
          <div className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getBadgeColor(grade.percentage)}`}>
            {grade.percentage.toFixed(1)}%
          </div>
        </div>

        {/* Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1 rounded-full hover:bg-gray-100 focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
          
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg z-10 border border-gray-100">
              <button
                onClick={() => {
                  onEdit(grade.id);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {t('edit')}
              </button>
              <button
                onClick={() => {
                  onDelete(grade.id);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                {t('delete')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GradeListItem; 