import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Course, CourseStatus } from '../../../types/course';
import { Language } from '../../../types/auth';
import { CourseIcon } from './CourseIcons';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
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
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-primary-100 rounded-full text-primary-600">
            <CourseIcon className="h-6 w-6" />
          </div>
          
          {course.status && (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClasses(course.status)}`}>
              {getStatusText(course.status)}
            </span>
          )}
        </div>
        
        <Link to={`/courses/${course.id}`} className="block">
          <h3 className="text-lg font-medium text-gray-900 hover:text-primary-600 transition-colors duration-150 mb-1 line-clamp-2">
            {course.name[Language.ENGLISH]}
          </h3>
        </Link>
        
        <div className="text-sm text-gray-500 mb-2">
          <div className="flex items-center mb-1">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
            <span>{course.code}</span>
          </div>
          
          <div className="flex items-center mb-1">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>{course.department}</span>
          </div>
          
          <div className="flex items-center">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{t('course.level')} {course.level}</span>
          </div>
        </div>
        
        {course.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {course.description}
          </p>
        )}
      </div>
      
      <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-900">
            {course.credits} {t('course.credits')}
          </span>
          
          <Link
            to={`/courses/${course.id}`}
            className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            {t('common.details')}
            <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}; 