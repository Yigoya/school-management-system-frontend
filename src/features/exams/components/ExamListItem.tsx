import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { Exam, ExamType } from '../../../types/exam';
import { Language } from '../../../types/auth';
import { ExamIcon, ScheduleIcon, TypeIcon, TimerIcon } from './ExamIcons';

interface ExamListItemProps {
  exam: Exam;
}

const ExamListItem: React.FC<ExamListItemProps> = ({ exam }) => {
  const { t } = useTranslation();

  // Format exam duration in hours and minutes
  const formatDuration = (minutes?: number) => {
    if (!minutes) return t('notSpecified');
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 
      ? `${hours} ${t('hours')} ${mins > 0 ? `${mins} ${t('minutes')}` : ''}`
      : `${mins} ${t('minutes')}`;
  };

  // Get exam type label
  const getExamTypeLabel = (type: ExamType) => {
    switch (type) {
      case ExamType.WRITTEN:
        return t('examTypeWritten');
      case ExamType.ORAL:
        return t('examTypeOral');
      case ExamType.PRACTICAL:
        return t('examTypePractical');
      case ExamType.MULTIPLE_CHOICE:
        return t('examTypeMultipleChoice');
      case ExamType.MIXED:
        return t('examTypeMixed');
      default:
        return type;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 mb-4">
      <Link to={`/exams/${exam.id}`} className="flex flex-col sm:flex-row sm:items-center">
        <div className="flex-grow">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{exam.title}</h3>
          
          <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-600 mb-2">
            <span className="flex items-center mr-4 mb-1 sm:mb-0">
              <ExamIcon className="w-4 h-4 mr-1" />
              {exam.course?.name[Language.ENGLISH] || t('noCourse')}
            </span>
            
            <span className="flex items-center mr-4 mb-1 sm:mb-0">
              <ScheduleIcon className="w-4 h-4 mr-1" />
              {format(new Date(exam.scheduledAt), 'PPp')}
            </span>
            
            <span className="flex items-center mr-4 mb-1 sm:mb-0">
              <TypeIcon className="w-4 h-4 mr-1" />
              {getExamTypeLabel(exam.type)}
            </span>
            
            {exam.duration && (
              <span className="flex items-center">
                <TimerIcon className="w-4 h-4 mr-1" />
                {formatDuration(exam.duration)}
              </span>
            )}
          </div>
          
          {exam.description && (
            <p className="text-sm text-gray-500 line-clamp-2">{exam.description}</p>
          )}
        </div>
        
        <div className="flex flex-col items-end mt-2 sm:mt-0">
          <div className="bg-primary-50 text-primary-700 font-medium text-sm rounded-full px-3 py-1">
            {t('totalMarks')}: {exam.totalMarks}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {t('passingMarks')}: {exam.passingMarks}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ExamListItem; 