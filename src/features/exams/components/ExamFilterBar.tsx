import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExamType } from '../../../types/exam';

interface ExamFilterBarProps {
  onFilterChange: (filters: ExamFilters) => void;
  courseOptions?: { id: string; name: string }[];
  teacherOptions?: { id: string; name: string }[];
  showCourseFilter?: boolean;
  showTeacherFilter?: boolean;
}

export interface ExamFilters {
  search?: string;
  courseId?: string;
  teacherId?: string;
  type?: ExamType;
  dateRange?: {
    from?: string;
    to?: string;
  };
}

const ExamFilterBar: React.FC<ExamFilterBarProps> = ({
  onFilterChange,
  courseOptions = [],
  teacherOptions = [],
  showCourseFilter = true,
  showTeacherFilter = true,
}) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<ExamFilters>({});

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedFilters = {
      ...filters,
      search: e.target.value || undefined
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    const updatedFilters = {
      ...filters,
      [name]: value || undefined
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    const updatedFilters = {
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [name === 'fromDate' ? 'from' : 'to']: value || undefined
      }
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    onFilterChange({});
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search field */}
        <div className="relative">
          <input
            type="text"
            placeholder={t('searchExams')}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 pl-10"
            value={filters.search || ''}
            onChange={handleSearchChange}
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        {/* Exam Type Filter */}
        <div>
          <select
            name="type"
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            value={filters.type || ''}
            onChange={handleSelectChange}
          >
            <option value="">{t('allExamTypes')}</option>
            <option value={ExamType.WRITTEN}>{t('examTypeWritten')}</option>
            <option value={ExamType.ORAL}>{t('examTypeOral')}</option>
            <option value={ExamType.PRACTICAL}>{t('examTypePractical')}</option>
            <option value={ExamType.MULTIPLE_CHOICE}>{t('examTypeMultipleChoice')}</option>
            <option value={ExamType.MIXED}>{t('examTypeMixed')}</option>
          </select>
        </div>
        
        {/* Course Filter */}
        {showCourseFilter && (
          <div>
            <select
              name="courseId"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              value={filters.courseId || ''}
              onChange={handleSelectChange}
            >
              <option value="">{t('allCourses')}</option>
              {courseOptions.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
        )}
        
        {/* Teacher/Invigilator Filter */}
        {showTeacherFilter && (
          <div>
            <select
              name="teacherId"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              value={filters.teacherId || ''}
              onChange={handleSelectChange}
            >
              <option value="">{t('allInvigilators')}</option>
              {teacherOptions.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      {/* Date Range Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('fromDate')}
          </label>
          <input
            type="date"
            name="fromDate"
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            value={filters.dateRange?.from || ''}
            onChange={handleDateChange}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('toDate')}
          </label>
          <input
            type="date"
            name="toDate"
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            value={filters.dateRange?.to || ''}
            onChange={handleDateChange}
          />
        </div>
      </div>
      
      {/* Clear Filters */}
      <div className="flex justify-end mt-4">
        <button
          onClick={handleClearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium focus:outline-none focus:underline"
        >
          {t('clearFilters')}
        </button>
      </div>
    </div>
  );
};

export default ExamFilterBar; 