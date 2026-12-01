import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TagIcon } from './DocumentIcons';

interface DocumentFilterBarProps {
  onFilterChange: (filters: DocumentFilters) => void;
  courseOptions?: { id: string; name: string }[];
  userOptions?: { id: string; name: string; role: string }[];
  tags?: string[];
  fileTypes?: string[];
  showCourseFilter?: boolean;
  showUserFilter?: boolean;
}

export interface DocumentFilters {
  search?: string;
  courseId?: string;
  uploadedById?: string;
  fileType?: string;
  isPublic?: boolean;
  tags?: string[];
}

const DocumentFilterBar: React.FC<DocumentFilterBarProps> = ({
  onFilterChange,
  courseOptions = [],
  userOptions = [],
  tags = [],
  fileTypes = [],
  showCourseFilter = true,
  showUserFilter = true,
}) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<DocumentFilters>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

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

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    
    const updatedFilters = {
      ...filters,
      [name]: checked || undefined
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleTagClick = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(newSelectedTags);
    
    const updatedFilters = {
      ...filters,
      tags: newSelectedTags.length > 0 ? newSelectedTags : undefined
    };
    
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSelectedTags([]);
    onFilterChange({});
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      {/* Search field */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder={t('searchDocuments')}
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
      
      {/* First row of filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* File Type Filter */}
        <div>
          <select
            name="fileType"
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            value={filters.fileType || ''}
            onChange={handleSelectChange}
          >
            <option value="">{t('allFileTypes')}</option>
            {fileTypes.map((type, index) => (
              <option key={index} value={type}>
                {type.toUpperCase()}
              </option>
            ))}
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
        
        {/* Uploader Filter */}
        {showUserFilter && (
          <div>
            <select
              name="uploadedById"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              value={filters.uploadedById || ''}
              onChange={handleSelectChange}
            >
              <option value="">{t('allUploaders')}</option>
              {userOptions.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({t(user.role.toLowerCase())})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      {/* Public/Private Filter */}
      <div className="flex items-center mb-4">
        <input
          id="isPublic"
          name="isPublic"
          type="checkbox"
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          checked={filters.isPublic || false}
          onChange={handleCheckboxChange}
        />
        <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-700">
          {t('showOnlyPublicDocuments')}
        </label>
      </div>
      
      {/* Tags */}
      {tags.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">{t('filterByTags')}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <button
                key={index}
                onClick={() => handleTagClick(tag)}
                className={`inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium ${
                  selectedTags.includes(tag)
                    ? 'bg-primary-100 text-primary-800'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                <TagIcon className="w-3 h-3 mr-1" />
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Clear Filters */}
      <div className="flex justify-end">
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

export default DocumentFilterBar; 