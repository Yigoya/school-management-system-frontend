import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { StudentIcon, PrisonIcon, SecurityIcon, CalendarIcon } from '../../../components/ui/StudentIcons';

interface ReviewStepProps {
  formData: any;
  photoPreview: string | null;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ formData, photoPreview }) => {
  const { t } = useTranslation();
  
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
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('reviewInformation')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('reviewDescription')}
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row md:space-x-6">
        {/* Left column - photo and basic info */}
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex flex-col items-center">
              {photoPreview ? (
                <img 
                  src={photoPreview} 
                  alt="Student" 
                  className="h-40 w-40 object-cover rounded-full mb-4 border-4 border-white shadow-md" 
                />
              ) : (
                <div className="h-40 w-40 rounded-full bg-[#1a237e] flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-md">
                  {formData.firstName.charAt(0)}
                  {formData.lastName.charAt(0)}
                </div>
              )}
              
              <h2 className="text-xl font-bold text-gray-900 text-center">
                {formData.firstName} {formData.lastName}
              </h2>
              
              <p className="text-gray-500 mb-2">{formData.email}</p>
              
              <div className="flex items-center space-x-1 text-sm font-medium text-gray-700 mb-1">
                <PrisonIcon className="w-4 h-4 text-[#1a237e]" />
                <span>{t('inmateID')}: {formData.inmateId}</span>
              </div>
              
              <div className="flex items-center space-x-1 text-sm font-medium">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSecurityLevelColor(formData.securityLevel)}`}>
                  <SecurityIcon className="w-3 h-3 mr-1" />
                  {t('securityLevel')}: {formData.securityLevel}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right column - details */}
        <div className="md:w-2/3">
          <div className="space-y-6">
            {/* Personal Information */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center mb-3">
                <StudentIcon className="w-4 h-4 mr-1" />
                {t('personalInformation')}
              </h4>
              
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="px-4 py-5 sm:p-6">
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('gender')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{t(formData.gender.toLowerCase())}</dd>
                    </div>
                    
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('phone')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.phone}</dd>
                    </div>
                    
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">{t('address')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.address}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            
            {/* Inmate Details */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center mb-3">
                <PrisonIcon className="w-4 h-4 mr-1" />
                {t('inmateDetails')}
              </h4>
              
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="px-4 py-5 sm:p-6">
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('crimeType')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{t(formData.crimeType.toLowerCase())}</dd>
                    </div>
                    
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('emergencyContact')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.emergencyContact || t('notProvided')}</dd>
                    </div>
                    
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('sentenceStart')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.sentenceStart}</dd>
                    </div>
                    
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('sentenceEnd')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.sentenceEnd}</dd>
                    </div>
                    
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">{t('medicalNotes')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {formData.medicalNotes || t('noMedicalConcerns')}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            
            {/* Education Information */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center mb-3">
                <CalendarIcon className="w-4 h-4 mr-1" />
                {t('educationInformation')}
              </h4>
              
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <div className="px-4 py-5 sm:p-6">
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('currentSemester')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">{formData.currentSemester}</dd>
                    </div>
                    
                    <div className="sm:col-span-1">
                      <dt className="text-sm font-medium text-gray-500">{t('status')}</dt>
                      <dd className="mt-1 text-sm">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${formData.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {formData.isActive ? t('active') : t('inactive')}
                        </span>
                      </dd>
                    </div>
                    
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">{t('estimatedGraduation')}</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {new Date(
                          new Date().setMonth(
                            new Date().getMonth() + (6 - formData.currentSemester) * 6
                          )
                        ).toLocaleDateString()}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              {t('reviewWarning')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewStep; 