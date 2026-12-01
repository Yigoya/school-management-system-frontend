import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { GraduationCapIcon } from '../../../components/ui/StudentIcons';

const EducationalBackgroundStep = () => {
  const { t } = useTranslation();
  
  const { 
    register, 
    formState: { errors } 
  } = useFormContext();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('educationalBackground')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('educationalBackgroundDescription')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
        {/* Current Semester */}
        <div className="sm:col-span-3">
          <label htmlFor="currentSemester" className="block text-sm font-medium text-gray-700">
            {t('currentSemester')} *
          </label>
          <div className="mt-1">
            <select
              id="currentSemester"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.currentSemester ? 'border-red-300' : ''
              }`}
              {...register('currentSemester', { valueAsNumber: true })}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>
          {errors.currentSemester && (
            <p className="mt-1 text-sm text-red-600">
              {errors.currentSemester.message as string}
            </p>
          )}
        </div>
        
        {/* Status (Active/Inactive) */}
        <div className="sm:col-span-3">
          <label htmlFor="isActive" className="block text-sm font-medium text-gray-700">
            {t('status')}
          </label>
          <div className="mt-1">
            <select
              id="isActive"
              className="shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md"
              {...register('isActive', { 
                setValueAs: (value) => value === 'true' || value === true 
              })}
            >
              <option value="true">{t('active')}</option>
              <option value="false">{t('inactive')}</option>
            </select>
          </div>
        </div>
        
        {/* Education notice for extended fields */}
        <div className="sm:col-span-6">
          <div className="bg-blue-50 border border-blue-100 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <GraduationCapIcon className="h-5 w-5 text-blue-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">
                  {t('educationToReleasePlan')}
                </h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>
                    {t('educationNotice')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationalBackgroundStep; 