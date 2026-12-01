import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { SecurityIcon } from '../../../components/ui/StudentIcons';

const InmateDetailsStep = () => {
  const { t } = useTranslation();
  
  const { 
    register, 
    formState: { errors },
    watch
  } = useFormContext();
  
  const securityLevel = watch('securityLevel');
  
  // Security level description
  const getSecurityLevelDescription = (level: number) => {
    switch (level) {
      case 1:
        return t('securityLevel1Description');
      case 2:
        return t('securityLevel2Description');
      case 3:
        return t('securityLevel3Description');
      case 4:
        return t('securityLevel4Description');
      case 5:
        return t('securityLevel5Description');
      default:
        return '';
    }
  };
  
  // Security level color
  const getSecurityLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'text-green-600';
      case 2: return 'text-blue-600';
      case 3: return 'text-yellow-600';
      case 4: return 'text-orange-600';
      case 5: return 'text-red-600';
      default: return 'text-gray-600';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('inmateDetails')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('inmateDetailsFormDescription')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
        {/* Inmate ID */}
        <div className="sm:col-span-3">
          <label htmlFor="inmateId" className="block text-sm font-medium text-gray-700">
            {t('inmateID')} *
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="inmateId"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.inmateId ? 'border-red-300' : ''
              }`}
              placeholder="INM-12345"
              {...register('inmateId')}
            />
          </div>
          {errors.inmateId && (
            <p className="mt-1 text-sm text-red-600">
              {errors.inmateId.message as string}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {t('inmateIdHint')}
          </p>
        </div>
        
        {/* Crime Type */}
        <div className="sm:col-span-3">
          <label htmlFor="crimeType" className="block text-sm font-medium text-gray-700">
            {t('crimeType')} *
          </label>
          <div className="mt-1">
            <select
              id="crimeType"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.crimeType ? 'border-red-300' : ''
              }`}
              {...register('crimeType')}
            >
              <option value="MINOR">{t('minor')}</option>
              <option value="MODERATE">{t('moderate')}</option>
              <option value="SERIOUS">{t('serious')}</option>
              <option value="SEVERE">{t('severe')}</option>
            </select>
          </div>
          {errors.crimeType && (
            <p className="mt-1 text-sm text-red-600">
              {errors.crimeType.message as string}
            </p>
          )}
        </div>
        
        {/* Sentence Start */}
        <div className="sm:col-span-3">
          <label htmlFor="sentenceStart" className="block text-sm font-medium text-gray-700">
            {t('sentenceStart')} *
          </label>
          <div className="mt-1">
            <input
              type="date"
              id="sentenceStart"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.sentenceStart ? 'border-red-300' : ''
              }`}
              {...register('sentenceStart')}
            />
          </div>
          {errors.sentenceStart && (
            <p className="mt-1 text-sm text-red-600">
              {errors.sentenceStart.message as string}
            </p>
          )}
        </div>
        
        {/* Sentence End */}
        <div className="sm:col-span-3">
          <label htmlFor="sentenceEnd" className="block text-sm font-medium text-gray-700">
            {t('sentenceEnd')} *
          </label>
          <div className="mt-1">
            <input
              type="date"
              id="sentenceEnd"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.sentenceEnd ? 'border-red-300' : ''
              }`}
              {...register('sentenceEnd')}
            />
          </div>
          {errors.sentenceEnd && (
            <p className="mt-1 text-sm text-red-600">
              {errors.sentenceEnd.message as string}
            </p>
          )}
        </div>
        
        {/* Security Level */}
        <div className="sm:col-span-6">
          <label htmlFor="securityLevel" className="block text-sm font-medium text-gray-700">
            {t('securityLevel')} *
          </label>
          <div className="mt-1">
            <input
              type="range"
              id="securityLevel"
              min="1"
              max="5"
              step="1"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              {...register('securityLevel', { valueAsNumber: true })}
            />
            <div className="flex justify-between text-xs text-gray-600 px-1">
              <span>1 - {t('minimum')}</span>
              <span>2 - {t('low')}</span>
              <span>3 - {t('medium')}</span>
              <span>4 - {t('high')}</span>
              <span>5 - {t('maximum')}</span>
            </div>
          </div>
          {errors.securityLevel && (
            <p className="mt-1 text-sm text-red-600">
              {errors.securityLevel.message as string}
            </p>
          )}
          
          <div className={`mt-3 p-3 rounded-md border ${
            securityLevel >= 4 
              ? 'bg-red-50 border-red-100' 
              : securityLevel === 3 
                ? 'bg-yellow-50 border-yellow-100' 
                : 'bg-blue-50 border-blue-100'
          }`}>
            <div className={`flex items-center text-sm font-medium mb-1 ${getSecurityLevelColor(securityLevel)}`}>
              <SecurityIcon className="w-4 h-4 mr-1" />
              {t('level')} {securityLevel}: {t(securityLevel === 1 ? 'minimum' : securityLevel === 2 ? 'low' : securityLevel === 3 ? 'medium' : securityLevel === 4 ? 'high' : 'maximum')}
            </div>
            <p className="text-sm text-gray-700">
              {getSecurityLevelDescription(securityLevel)}
            </p>
          </div>
        </div>
        
        {/* Medical Notes */}
        <div className="sm:col-span-6">
          <label htmlFor="medicalNotes" className="block text-sm font-medium text-gray-700">
            {t('medicalNotes')}
          </label>
          <div className="mt-1">
            <textarea
              id="medicalNotes"
              rows={3}
              className="shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder={t('medicalNotesPlaceholder')}
              {...register('medicalNotes')}
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {t('medicalNotesHint')}
          </p>
        </div>
        
        {/* Emergency Contact */}
        <div className="sm:col-span-6">
          <label htmlFor="emergencyContact" className="block text-sm font-medium text-gray-700">
            {t('emergencyContact')}
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="emergencyContact"
              className="shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder={t('emergencyContactPlaceholder')}
              {...register('emergencyContact')}
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {t('emergencyContactHint')}
          </p>
        </div>
      </div>
      
      <div className="pt-4 text-sm text-gray-500">
        {t('requiredFieldsNote')}
      </div>
    </div>
  );
};

export default InmateDetailsStep; 