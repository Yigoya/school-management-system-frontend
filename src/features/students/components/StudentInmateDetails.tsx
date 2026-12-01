import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Student } from '../../../services/api/studentApi';
import {
  SecurityIcon,
  TimeIcon,
  CalendarIcon,
  DocumentIcon,
  InfoIcon,
} from '../../../components/ui/StudentIcons';

interface StudentInmateDetailsProps {
  student: Student;
}

const StudentInmateDetails: React.FC<StudentInmateDetailsProps> = ({ student }) => {
  const { t } = useTranslation();
  
  // Calculate time served
  const calculateTimeServed = () => {
    const startDate = new Date(student.inmateInfo.sentenceStart);
    const today = new Date();
    
    const diffTime = today.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;
    
    return {
      years,
      months,
      days,
      totalDays: diffDays
    };
  };
  
  // Remaining sentence time
  const calculateRemainingTime = () => {
    const endDate = new Date(student.inmateInfo.sentenceEnd);
    const today = new Date();
    
    if (today > endDate) {
      return { years: 0, months: 0, days: 0, totalDays: 0 };
    }
    
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;
    
    return {
      years,
      months,
      days,
      totalDays: diffDays
    };
  };
  
  // Format time period
  const formatTimePeriod = (time: { years: number; months: number; days: number }) => {
    const parts = [];
    
    if (time.years > 0) {
      parts.push(`${time.years} ${time.years === 1 ? t('year') : t('years')}`);
    }
    
    if (time.months > 0) {
      parts.push(`${time.months} ${time.months === 1 ? t('month') : t('months')}`);
    }
    
    if (time.days > 0 || parts.length === 0) {
      parts.push(`${time.days} ${time.days === 1 ? t('day') : t('days')}`);
    }
    
    return parts.join(', ');
  };
  
  // Security level color
  const getSecurityLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-green-100 text-green-800';
      case 2: return 'bg-blue-100 text-blue-800';
      case 3: return 'bg-yellow-100 text-yellow-800';
      case 4: return 'bg-orange-100 text-orange-800';
      case 5: return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Crime type color
  const getCrimeTypeColor = (type: string) => {
    switch (type) {
      case 'MINOR': return 'bg-green-100 text-green-800';
      case 'MODERATE': return 'bg-blue-100 text-blue-800';
      case 'SERIOUS': return 'bg-orange-100 text-orange-800';
      case 'SEVERE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const timeServed = calculateTimeServed();
  const remainingTime = calculateRemainingTime();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('inmateDetails')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('inmateDetailsDescription')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inmate basic information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
            <InfoIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
            <h4 className="text-md font-medium text-gray-900">
              {t('inmateInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('inmateID')}
              </label>
              <div className="mt-1 text-sm font-medium text-gray-900">
                {student.inmateInfo.inmateId}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('securityLevel')}
              </label>
              <div className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSecurityLevelColor(student.inmateInfo.securityLevel)}`}>
                  <SecurityIcon className="w-3 h-3 mr-1" />
                  {t('level')} {student.inmateInfo.securityLevel}
                </span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('crimeType')}
              </label>
              <div className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCrimeTypeColor(student.inmateInfo.crimeType)}`}>
                  {t(student.inmateInfo.crimeType.toLowerCase())}
                </span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('emergencyContact')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.inmateInfo.emergencyContact || t('notProvided')}
              </div>
            </div>
          </div>
        </div>
        
        {/* Sentence information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
            <TimeIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
            <h4 className="text-md font-medium text-gray-900">
              {t('sentenceInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  {t('sentenceStart')}
                </label>
                <div className="mt-1 text-sm text-gray-900">
                  {new Date(student.inmateInfo.sentenceStart).toLocaleDateString()}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  {t('sentenceEnd')}
                </label>
                <div className="mt-1 text-sm text-gray-900">
                  {new Date(student.inmateInfo.sentenceEnd).toLocaleDateString()}
                </div>
              </div>
            </div>
            
            <div className="pt-2 border-t border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">
                    {t('timeServed')}
                  </div>
                  <div className="text-sm text-gray-900">
                    {formatTimePeriod(timeServed)}
                  </div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">
                    {t('remainingTime')}
                  </div>
                  <div className="text-sm text-gray-900">
                    {formatTimePeriod(remainingTime)}
                  </div>
                </div>
              </div>
              
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#1a237e] h-2 rounded-full" 
                    style={{ 
                      width: `${Math.min(
                        Math.round((timeServed.totalDays / (timeServed.totalDays + remainingTime.totalDays)) * 100),
                        100
                      )}%` 
                    }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{t('sentenceProgress')}</span>
                  <span>
                    {Math.min(
                      Math.round((timeServed.totalDays / (timeServed.totalDays + remainingTime.totalDays)) * 100),
                      100
                    )}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Medical information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#1a237e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h4 className="text-md font-medium text-gray-900">
              {t('medicalInformation')}
            </h4>
          </div>
          
          <div className="p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              {t('medicalNotes')}
            </label>
            <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-800 min-h-[120px]">
              {student.inmateInfo.medicalNotes || t('noMedicalConcerns')}
            </div>
          </div>
        </div>
        
        {/* Education-to-release planning */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center">
            <CalendarIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
            <h4 className="text-md font-medium text-gray-900">
              {t('releasePreparation')}
            </h4>
          </div>
          
          <div className="p-4">
            <div className="mb-4">
              <div className="font-medium text-sm text-gray-900 mb-1">
                {t('educationToReleasePlan')}
              </div>
              <div className="text-sm text-gray-600">
                {t('educationToReleaseDescription')}
              </div>
            </div>
            
            <div className="space-y-3">
              {remainingTime.totalDays > 0 ? (
                <>
                  <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                    <div className="font-medium text-sm text-blue-800 mb-1 flex items-center">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      {t('estimatedGraduation')}
                    </div>
                    <div className="text-sm text-blue-700">
                      {new Date(
                        new Date().setMonth(
                          new Date().getMonth() + (6 - student.currentSemester) * 6
                        )
                      ).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-3 rounded-md border border-green-100">
                    <div className="font-medium text-sm text-green-800 mb-1 flex items-center">
                      <DocumentIcon className="w-4 h-4 mr-1" />
                      {t('skillsToBeDeveloped')}
                    </div>
                    <ul className="text-sm text-green-700 pl-5 list-disc">
                      <li>{t('technicalSkill1')}</li>
                      <li>{t('technicalSkill2')}</li>
                      <li>{t('softSkill1')}</li>
                    </ul>
                  </div>
                </>
              ) : (
                <div className="bg-yellow-50 p-3 rounded-md border border-yellow-100">
                  <div className="font-medium text-sm text-yellow-800 mb-1">
                    {t('sentenceCompleted')}
                  </div>
                  <div className="text-sm text-yellow-700">
                    {t('sentenceCompletedDescription')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentInmateDetails; 