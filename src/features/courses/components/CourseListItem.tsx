import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Course, CourseStatus } from '../../../types/course';
import { Language } from '../../../types/auth';
import { CourseIcon } from './CourseIcons';

interface CourseListItemProps {
  course: Course;
  showActions?: boolean;
  onEditClick?: (course: Course) => void;
  onDeleteClick?: (course: Course) => void;
}

export const CourseListItem: React.FC<CourseListItemProps> = ({
  course,
  showActions = true,
  onEditClick,
  onDeleteClick
}) => {
  const { t } = useTranslation();
  
  // Status badge classes
  const getStatusClasses = (status: CourseStatus) => {
    switch (status) {
      case CourseStatus.ACTIVE:
        return 'bg-green-100 text-green-800';
      case CourseStatus.UPCOMING:
        return 'bg-blue-100 text-blue-800';
      case CourseStatus.COMPLETED:
        return 'bg-gray-100 text-gray-800';
      case CourseStatus.CANCELLED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Status text
  const getStatusText = (status: CourseStatus) => {
    switch (status) {
      case CourseStatus.ACTIVE:
        return t('course.active');
      case CourseStatus.UPCOMING:
        return t('course.upcoming');
      case CourseStatus.COMPLETED:
        return t('course.completed');
      case CourseStatus.CANCELLED:
        return t('course.cancelled');
      default:
        return status;
    }
  };
  
  return (
    <div className="bg-white shadow-sm rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start">
        {/* Course icon */}
        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-primary-100 rounded-full text-primary-600">
          <CourseIcon className="h-6 w-6" />
        </div>
        
        {/* Course info */}
        <div className="ml-4 flex-1">
          <div className="flex items-center justify-between">
            <Link 
              to={`/courses/${course.id}`}
              className="text-lg font-medium text-gray-900 hover:text-primary-600 transition-colors duration-150"
            >
              {course.name[Language.ENGLISH]}
            </Link>
            
            {course.status && (
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClasses(course.status)}`}>
                {getStatusText(course.status)}
              </span>
            )}
          </div>
          
          <div className="mt-1 text-sm text-gray-500 flex flex-wrap gap-x-3">
            <span className="inline-flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
              {course.code}
            </span>
            
            <span className="inline-flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              {course.department}
            </span>
            
            <span className="inline-flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {t('course.level')} {course.level}
            </span>
            
            <span className="inline-flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {course.credits} {t('course.credits')}
            </span>
            
            {course.teacherId && (
              <span className="inline-flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {course.teacher ? `${course.teacher.user.profile.firstName} ${course.teacher.user.profile.lastName}` : t('course.assignedTeacher')}
              </span>
            )}
          </div>
          
          {/* Course description (truncated) */}
          {course.description && (
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">
              {course.description}
            </p>
          )}
          
          {/* Action buttons */}
          {showActions && (
            <div className="mt-4 flex space-x-3">
              <Link
                to={`/courses/${course.id}`}
                className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {t('common.view')}
              </Link>
              
              {onEditClick && (
                <button
                  onClick={() => onEditClick(course)}
                  className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  {t('common.edit')}
                </button>
              )}
              
              {onDeleteClick && (
                <button
                  onClick={() => onDeleteClick(course)}
                  className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  {t('common.delete')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 