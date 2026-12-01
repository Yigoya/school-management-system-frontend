import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { GradeType } from '../../../types/grade';

interface GradeFilterBarProps {
  onFilterChange: (filters: {
    search?: string;
    studentId?: string;
    courseId?: string;
    type?: GradeType;
    minValue?: number;
    maxValue?: number;
    dateFrom?: string;
    dateTo?: string;
  }) => void;
  studentId?: string;
  courseId?: string;
}

const GradeFilterBar = ({ 
  onFilterChange,
  studentId: initialStudentId,
  courseId: initialCourseId
}: GradeFilterBarProps) => {
  const { t } = useTranslation();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [studentId, setStudentId] = useState(initialStudentId || '');
  const [courseId, setCourseId] = useState(initialCourseId || '');
  const [type, setType] = useState<GradeType | ''>('');
  const [minValue, setMinValue] = useState<number | ''>('');
  const [maxValue, setMaxValue] = useState<number | ''>('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Apply filters when component mounts if initial values provided
  useEffect(() => {
    const initialFilters: Record<string, string | number> = {};
    if (initialStudentId) initialFilters.studentId = initialStudentId;
    if (initialCourseId) initialFilters.courseId = initialCourseId;
    
    if (Object.keys(initialFilters).length > 0) {
      onFilterChange(initialFilters);
    }
  }, [initialStudentId, initialCourseId, onFilterChange]);

  const applyFilters = () => {
    const filters: Record<string, string | number> = {};
    
    if (search) filters.search = search;
    if (studentId) filters.studentId = studentId;
    if (courseId) filters.courseId = courseId;
    if (type) filters.type = type;
    if (minValue !== '') filters.minValue = minValue as number;
    if (maxValue !== '') filters.maxValue = maxValue as number;
    if (dateFrom) filters.dateFrom = dateFrom;
    if (dateTo) filters.dateTo = dateTo;
    
    onFilterChange(filters);
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    setSearch('');
    setStudentId(initialStudentId || '');
    setCourseId(initialCourseId || '');
    setType('');
    setMinValue('');
    setMaxValue('');
    setDateFrom('');
    setDateTo('');
    
    const filters: Record<string, string | number> = {};
    if (initialStudentId) filters.studentId = initialStudentId;
    if (initialCourseId) filters.courseId = initialCourseId;
    
    onFilterChange(filters);
    setIsFilterOpen(false);
  };

  return (
    <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder={t('searchGrades')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                applyFilters();
              }
            }}
          />
        </div>

        {/* Filter Button */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <svg className="-ml-1 mr-2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {t('filters')}
          </button>
          
          <button
            onClick={applyFilters}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            {t('apply')}
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {isFilterOpen && (
        <div className="mt-4 border-t border-gray-200 pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Grade Type Filter */}
          <div>
            <label htmlFor="grade-type" className="block text-sm font-medium text-gray-700 mb-1">
              {t('gradeType')}
            </label>
            <select
              id="grade-type"
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={type}
              onChange={(e) => setType(e.target.value as GradeType | '')}
            >
              <option value="">{t('allTypes')}</option>
              <option value={GradeType.EXAM}>{t('exam')}</option>
              <option value={GradeType.QUIZ}>{t('quiz')}</option>
              <option value={GradeType.ASSIGNMENT}>{t('assignment')}</option>
              <option value={GradeType.PROJECT}>{t('project')}</option>
              <option value={GradeType.PARTICIPATION}>{t('participation')}</option>
              <option value={GradeType.MIDTERM}>{t('midterm')}</option>
              <option value={GradeType.FINAL}>{t('final')}</option>
              <option value={GradeType.OTHER}>{t('other')}</option>
            </select>
          </div>

          {/* Min Value Filter */}
          <div>
            <label htmlFor="min-value" className="block text-sm font-medium text-gray-700 mb-1">
              {t('minValue')}
            </label>
            <input
              type="number"
              id="min-value"
              className="block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              min="0"
              max="100"
              value={minValue}
              onChange={(e) => {
                const value = e.target.value === '' ? '' : Number(e.target.value);
                setMinValue(value);
              }}
            />
          </div>

          {/* Max Value Filter */}
          <div>
            <label htmlFor="max-value" className="block text-sm font-medium text-gray-700 mb-1">
              {t('maxValue')}
            </label>
            <input
              type="number"
              id="max-value"
              className="block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              min="0"
              max="100"
              value={maxValue}
              onChange={(e) => {
                const value = e.target.value === '' ? '' : Number(e.target.value);
                setMaxValue(value);
              }}
            />
          </div>

          {/* Date From Filter */}
          <div>
            <label htmlFor="date-from" className="block text-sm font-medium text-gray-700 mb-1">
              {t('dateFrom')}
            </label>
            <input
              type="date"
              id="date-from"
              className="block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>

          {/* Date To Filter */}
          <div>
            <label htmlFor="date-to" className="block text-sm font-medium text-gray-700 mb-1">
              {t('dateTo')}
            </label>
            <input
              type="date"
              id="date-to"
              className="block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>

          {/* Reset Button */}
          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('reset')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GradeFilterBar; 