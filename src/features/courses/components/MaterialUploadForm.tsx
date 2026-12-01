import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CourseMaterial, CourseMaterialType } from '../../../types/course';
import { Language } from '../../../types/auth';
import { SecurityClearance } from '../../../types/teacher';

interface MaterialUploadFormProps {
  courseId: string;
  material?: CourseMaterial | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const MaterialUploadForm: React.FC<MaterialUploadFormProps> = ({
  courseId,
  material,
  onSuccess,
  onCancel
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditMode = !!material;
  
  // Form state
  const [title, setTitle] = useState('');
  const [type, setType] = useState<CourseMaterialType>(CourseMaterialType.DOCUMENT);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [securityLevel, setSecurityLevel] = useState<SecurityClearance>(SecurityClearance.LOW);
  const [file, setFile] = useState<File | null>(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [textContent, setTextContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Initialize form data for edit mode
  useEffect(() => {
    if (isEditMode && material) {
      setTitle(material.title);
      setType(material.type);
      setLanguage(material.language);
      setSecurityLevel(material.securityLevel);
      
      if (material.type === CourseMaterialType.LINK && material.fileUrl) {
        setLinkUrl(material.fileUrl);
      } else if (material.type === CourseMaterialType.TEXT && material.content) {
        setTextContent(material.content);
      }
    }
  }, [isEditMode, material]);
  
  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      // Clear file error if exists
      if (errors.file) {
        setErrors({ ...errors, file: '' });
      }
    }
  };
  
  // Trigger file input click
  const handleChooseFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!title.trim()) {
      newErrors.title = t('course.titleRequired');
    }
    
    if (type === CourseMaterialType.DOCUMENT || type === CourseMaterialType.VIDEO || type === CourseMaterialType.AUDIO) {
      if (!file && !isEditMode) {
        newErrors.file = t('course.fileRequired');
      }
    } else if (type === CourseMaterialType.LINK) {
      if (!linkUrl.trim()) {
        newErrors.linkUrl = t('course.linkRequired');
      } else if (!linkUrl.startsWith('http')) {
        newErrors.linkUrl = t('course.validLinkRequired');
      }
    } else if (type === CourseMaterialType.TEXT) {
      if (!textContent.trim()) {
        newErrors.textContent = t('course.contentRequired');
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would call your API service here
      /*
      const formData = new FormData();
      formData.append('courseId', courseId);
      formData.append('title', title);
      formData.append('type', type);
      formData.append('language', language);
      formData.append('securityLevel', securityLevel);
      
      if (file) {
        formData.append('file', file);
      }
      
      if (type === CourseMaterialType.LINK) {
        formData.append('fileUrl', linkUrl);
      }
      
      if (type === CourseMaterialType.TEXT) {
        formData.append('content', textContent);
      }
      
      if (isEditMode) {
        await updateMaterial({ id: material?.id, formData }).unwrap();
      } else {
        await uploadMaterial(formData).unwrap();
      }
      */
      
      onSuccess();
    } catch (error) {
      console.error('Error saving material:', error);
      setErrors({
        ...errors,
        form: t('course.errorSavingMaterial')
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* General error message */}
      {errors.form && (
        <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{errors.form}</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div className="col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            {t('course.materialTitle')} *
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.title ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            }`}
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>
        
        {/* Material Type */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700">
            {t('course.materialType')} *
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as CourseMaterialType)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            disabled={isEditMode} // Cannot change type when editing
          >
            <option value={CourseMaterialType.DOCUMENT}>{t('course.document')}</option>
            <option value={CourseMaterialType.VIDEO}>{t('course.video')}</option>
            <option value={CourseMaterialType.AUDIO}>{t('course.audio')}</option>
            <option value={CourseMaterialType.LINK}>{t('course.link')}</option>
            <option value={CourseMaterialType.TEXT}>{t('course.text')}</option>
          </select>
          {isEditMode && <p className="mt-1 text-xs text-gray-500">{t('course.cannotChangeType')}</p>}
        </div>
        
        {/* Language */}
        <div>
          <label htmlFor="language" className="block text-sm font-medium text-gray-700">
            {t('course.contentLanguage')} *
          </label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value={Language.ENGLISH}>{t('language.english')}</option>
            <option value={Language.AMHARIC}>{t('language.amharic')}</option>
            <option value={Language.AFAN_OROMO}>{t('language.afanOromo')}</option>
          </select>
        </div>
        
        {/* Security Level */}
        <div>
          <label htmlFor="securityLevel" className="block text-sm font-medium text-gray-700">
            {t('course.securityLevel')} *
          </label>
          <select
            id="securityLevel"
            value={securityLevel}
            onChange={(e) => setSecurityLevel(e.target.value as SecurityClearance)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value={SecurityClearance.LOW}>{t('security.low')}</option>
            <option value={SecurityClearance.MEDIUM}>{t('security.medium')}</option>
            <option value={SecurityClearance.HIGH}>{t('security.high')}</option>
          </select>
        </div>
        
        {/* Content based on type */}
        <div className="col-span-2">
          {(type === CourseMaterialType.DOCUMENT || type === CourseMaterialType.VIDEO || type === CourseMaterialType.AUDIO) && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                {t('course.fileUpload')} {!isEditMode && '*'}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                className="sr-only"
                onChange={handleFileChange}
                accept={
                  type === CourseMaterialType.DOCUMENT
                    ? '.pdf,.doc,.docx,.ppt,.pptx'
                    : type === CourseMaterialType.VIDEO
                    ? '.mp4,.mov,.avi,.webm'
                    : '.mp3,.wav,.ogg'
                }
              />
              <div className="mt-1 flex items-center">
                {file ? (
                  <div className="bg-gray-100 p-2 rounded-md flex items-center">
                    <span className="text-sm text-gray-900 mr-2">{file.name}</span>
                    <span className="text-xs text-gray-500">({Math.round(file.size / 1024)} KB)</span>
                  </div>
                ) : (
                  <div className="space-y-1 text-center">
                    <div 
                      className="border-2 border-gray-300 border-dashed rounded-md px-6 pt-5 pb-6 flex items-center justify-center cursor-pointer hover:border-primary-500"
                      onClick={handleChooseFile}
                    >
                      <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <div className="text-sm text-gray-600">
                          <span className="text-primary-600 font-medium">{t('course.clickToUpload')}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {type === CourseMaterialType.DOCUMENT
                            ? 'PDF, DOC, DOCX, PPT, PPTX'
                            : type === CourseMaterialType.VIDEO
                            ? 'MP4, MOV, AVI, WEBM'
                            : 'MP3, WAV, OGG'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {file && (
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="ml-3 text-sm text-red-600 hover:text-red-700"
                  >
                    {t('common.remove')}
                  </button>
                )}
              </div>
              {errors.file && <p className="mt-1 text-sm text-red-600">{errors.file}</p>}
              {isEditMode && (
                <p className="mt-1 text-sm text-gray-500">
                  {t('course.leaveEmptyToKeep')}
                </p>
              )}
            </div>
          )}
          
          {type === CourseMaterialType.LINK && (
            <div>
              <label htmlFor="linkUrl" className="block text-sm font-medium text-gray-700">
                {t('course.linkURL')} *
              </label>
              <input
                type="url"
                id="linkUrl"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://example.com"
                className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                  errors.linkUrl ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
                }`}
              />
              {errors.linkUrl && <p className="mt-1 text-sm text-red-600">{errors.linkUrl}</p>}
            </div>
          )}
          
          {type === CourseMaterialType.TEXT && (
            <div>
              <label htmlFor="textContent" className="block text-sm font-medium text-gray-700">
                {t('course.textContent')} *
              </label>
              <textarea
                id="textContent"
                rows={6}
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                  errors.textContent ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
                }`}
              />
              {errors.textContent && <p className="mt-1 text-sm text-red-600">{errors.textContent}</p>}
            </div>
          )}
        </div>
      </div>
      
      {/* Form Actions */}
      <div className="mt-6 flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          disabled={isLoading}
        >
          {t('common.cancel')}
        </button>
        
        <button
          type="submit"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading && (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
          {isEditMode ? t('course.updateMaterial') : t('course.uploadMaterial')}
        </button>
      </div>
    </form>
  );
}; 