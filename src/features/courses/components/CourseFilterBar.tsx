import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CourseStatus } from '../../../types/course';
import { Language } from '../../../types/auth';
import { CourseListIcon, CourseGridIcon } from './CourseIcons';

export interface CourseFilters {
  search: string;
  department: string;
  level: string;
  language: string;
  status: string;
}

interface CourseFilterBarProps {
  onFilterChange: (filters: CourseFilters) => void;
  departments: string[];
  levels: string[];
  languages: Language[];
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export const CourseFilterBar: React.FC<CourseFilterBarProps> = ({ 
  onFilterChange, 
  departments,
  levels,
  languages,
  viewMode,
  onViewModeChange
}) => {
  const { t } = useTranslation();
  
  const [filters, setFilters] = useState<CourseFilters>({
    search: '',
    department: '',
    level: '',
    language: '',
    status: '',
  });
  
  const [showFilters, setShowFilters] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    const updatedFilters = {
      ...filters,
      [name]: value,
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleReset = () => {
    const resetFilters = {
      search: '',
      department: '',
      level: '',
      language: '',
      status: '',
    };
    
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };
  
  return (
    <div className="bg-white shadow-sm rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Search bar */}
        <div className="flex-grow">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleInputChange}
              className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
              placeholder={t('course.searchCourses')}
            />
          </div>
        </div>
        
        {/* Toggle filters button */}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <svg className={`-ml-0.5 mr-2 h-4 w-4 ${showFilters ? 'text-primary-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {t('common.filters')}
        </button>
        
        {/* Reset filters button */}
        {(filters.department || filters.level || filters.language || filters.status) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <svg className="-ml-0.5 mr-2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {t('common.reset')}
          </button>
        )}
      </div>
      
      {/* Filter options */}
      {showFilters && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Department filter */}
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-gray-700">
              {t('course.department')}
            </label>
            <select
              id="department"
              name="department"
              value={filters.department}
              onChange={handleInputChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">{t('course.allDepartments')}</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>
          
          {/* Level filter */}
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-gray-700">
              {t('course.level')}
            </label>
            <select
              id="level"
              name="level"
              value={filters.level}
              onChange={handleInputChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">{t('course.allLevels')}</option>
              {levels.map((level) => (
                <option key={level} value={level}>
                  {t('course.level')} {level}
                </option>
              ))}
            </select>
          </div>
          
          {/* Language filter */}
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700">
              {t('course.language')}
            </label>
            <select
              id="language"
              name="language"
              value={filters.language}
              onChange={handleInputChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">{t('course.allLanguages')}</option>
              {languages.map((language) => (
                <option key={language} value={language}>
                  {language === Language.ENGLISH
                    ? t('language.english')
                    : language === Language.AMHARIC
                    ? t('language.amharic')
                    : t('language.afanOromo')}
                </option>
              ))}
            </select>
          </div>
          
          {/* Status filter */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              {t('course.status')}
            </label>
            <select
              id="status"
              name="status"
              value={filters.status}
              onChange={handleInputChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">{t('course.allStatuses')}</option>
              <option value={CourseStatus.ACTIVE}>{t('course.active')}</option>
              <option value={CourseStatus.UPCOMING}>{t('course.upcoming')}</option>
              <option value={CourseStatus.COMPLETED}>{t('course.completed')}</option>
              <option value={CourseStatus.CANCELLED}>{t('course.cancelled')}</option>
            </select>
          </div>
        </div>
      )}
      
      {/* View Mode Toggle */}
      <div className="flex items-center space-x-2 flex-shrink-0">
        <button
          type="button"
          className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
          onClick={() => onViewModeChange('grid')}
          aria-label={t('course.gridView')}
        >
          <CourseGridIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
          onClick={() => onViewModeChange('list')}
          aria-label={t('course.listView')}
        >
          <CourseListIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}; 