import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Course, CourseStatus } from '../../../types/course';
import { Language } from '../../../types/auth';
import { CreateCourseRequest, UpdateCourseRequest } from '../../../services/api/courseApi';

interface CourseFormProps {
  course?: Course;
  isLoading: boolean;
  onSubmit: any; // CreateCourseMutation or UpdateCourseMutation
  onSuccess: () => void;
  onError: (error: any) => void;
  onCancel: () => void;
}

export const CourseForm: React.FC<CourseFormProps> = ({
  course,
  isLoading,
  onSubmit,
  onSuccess,
  onError,
  onCancel
}) => {
  const { t } = useTranslation();
  const isEditMode = !!course;
  
  // Form state
  const [formData, setFormData] = useState<CreateCourseRequest | UpdateCourseRequest>({
    code: '',
    name: { [Language.ENGLISH]: '' },
    level: '',
    department: '',
    description: '',
    credits: 3,
    duration: '16 weeks',
    language: Language.ENGLISH,
    programId: '',
    teacherId: '',
  });
  
  // Form validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Mock data - in a real app, these would come from API
  const programs = [
    { id: '1', name: 'General Education' },
    { id: '2', name: 'Computer Science' },
    { id: '3', name: 'Business Administration' },
  ];
  
  const teachers = [
    { id: '1', name: 'John Smith' },
    { id: '2', name: 'Sarah Johnson' },
    { id: '3', name: 'Michael Brown' },
  ];
  
  const departments = [
    'Mathematics', 
    'Language Arts', 
    'Sciences', 
    'Social Studies', 
    'Vocational Skills',
    'Computer Science',
    'Business'
  ];
  
  const levels = ['1', '2', '3', '4', '5'];
  
  // Initialize form data if editing
  useEffect(() => {
    if (isEditMode && course) {
      setFormData({
        code: course.code,
        name: course.name,
        level: course.level,
        department: course.department,
        description: course.description || '',
        credits: course.credits,
        duration: course.duration,
        language: course.language,
        programId: course.programId,
        teacherId: course.teacherId || '',
      });
    }
  }, [isEditMode, course]);
  
  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    // Convert number inputs to numbers
    let processedValue = type === 'number' ? Number(value) : value;
    
    setFormData({
      ...formData,
      [name]: processedValue
    });
    
    // Clear error for the field being edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  // Handle name translation changes
  const handleNameChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    language: Language
  ) => {
    setFormData({
      ...formData,
      name: {
        ...formData.name,
        [language]: e.target.value
      }
    });
    
    // Clear error for the name field
    if (errors.name) {
      setErrors({
        ...errors,
        name: ''
      });
    }
  };
  
  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.code?.trim()) {
      newErrors.code = t('course.codeRequired');
    }
    
    if (!formData.name?.[Language.ENGLISH]?.trim()) {
      newErrors.name = t('course.nameRequired');
    }
    
    if (!formData.level?.trim()) {
      newErrors.level = t('course.levelRequired');
    }
    
    if (!formData.department?.trim()) {
      newErrors.department = t('course.departmentRequired');
    }
    
    if (!formData.credits || formData.credits <= 0) {
      newErrors.credits = t('course.creditsRequired');
    }
    
    if (!formData.duration?.trim()) {
      newErrors.duration = t('course.durationRequired');
    }
    
    if (!formData.programId?.trim()) {
      newErrors.programId = t('course.programRequired');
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
    
    try {
      if (isEditMode && course) {
        await onSubmit({
          id: course.id,
          data: formData as UpdateCourseRequest
        }).unwrap();
      } else {
        await onSubmit(formData as CreateCourseRequest).unwrap();
      }
      onSuccess();
    } catch (error) {
      onError(error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div>
        <h2 className="text-lg font-medium text-gray-900 mb-4">{t('course.basicInformation')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Course Code */}
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700">
              {t('course.code')} *
            </label>
            <input
              type="text"
              id="code"
              name="code"
              value={formData.code || ''}
              onChange={handleChange}
              disabled={isEditMode} // Cannot change code when editing
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.code ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              } ${isEditMode ? 'bg-gray-100' : ''}`}
            />
            {errors.code && <p className="mt-1 text-sm text-red-600">{errors.code}</p>}
            {isEditMode && <p className="mt-1 text-xs text-gray-500">{t('course.cannotChangeCode')}</p>}
          </div>
          
          {/* Credits */}
          <div>
            <label htmlFor="credits" className="block text-sm font-medium text-gray-700">
              {t('course.credits')} *
            </label>
            <input
              type="number"
              id="credits"
              name="credits"
              min="1"
              max="20"
              value={formData.credits || ''}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.credits ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            />
            {errors.credits && <p className="mt-1 text-sm text-red-600">{errors.credits}</p>}
          </div>
          
          {/* Course Name (English) */}
          <div>
            <label htmlFor="nameEnglish" className="block text-sm font-medium text-gray-700">
              {t('course.nameEnglish')} *
            </label>
            <input
              type="text"
              id="nameEnglish"
              value={formData.name?.[Language.ENGLISH] || ''}
              onChange={(e) => handleNameChange(e, Language.ENGLISH)}
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>
          
          {/* Course Name (Amharic) - Optional */}
          <div>
            <label htmlFor="nameAmharic" className="block text-sm font-medium text-gray-700">
              {t('course.nameAmharic')}
            </label>
            <input
              type="text"
              id="nameAmharic"
              value={formData.name?.[Language.AMHARIC] || ''}
              onChange={(e) => handleNameChange(e, Language.AMHARIC)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            />
          </div>
          
          {/* Course Name (Afan Oromo) - Optional */}
          <div>
            <label htmlFor="nameAfanOromo" className="block text-sm font-medium text-gray-700">
              {t('course.nameAfanOromo')}
            </label>
            <input
              type="text"
              id="nameAfanOromo"
              value={formData.name?.[Language.AFAN_OROMO] || ''}
              onChange={(e) => handleNameChange(e, Language.AFAN_OROMO)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            />
          </div>
          
          {/* Language */}
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700">
              {t('course.instructionLanguage')} *
            </label>
            <select
              id="language"
              name="language"
              value={formData.language || Language.ENGLISH}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            >
              <option value={Language.ENGLISH}>{t('language.english')}</option>
              <option value={Language.AMHARIC}>{t('language.amharic')}</option>
              <option value={Language.AFAN_OROMO}>{t('language.afanOromo')}</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Classification */}
      <div className="pt-6 border-t border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">{t('course.classification')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Department */}
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-gray-700">
              {t('course.department')} *
            </label>
            <select
              id="department"
              name="department"
              value={formData.department || ''}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.department ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            >
              <option value="">{t('course.selectDepartment')}</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department}</p>}
          </div>
          
          {/* Level */}
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-gray-700">
              {t('course.level')} *
            </label>
            <select
              id="level"
              name="level"
              value={formData.level || ''}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.level ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            >
              <option value="">{t('course.selectLevel')}</option>
              {levels.map((level) => (
                <option key={level} value={level}>{t('course.level')} {level}</option>
              ))}
            </select>
            {errors.level && <p className="mt-1 text-sm text-red-600">{errors.level}</p>}
          </div>
          
          {/* Program */}
          <div>
            <label htmlFor="programId" className="block text-sm font-medium text-gray-700">
              {t('course.program')} *
            </label>
            <select
              id="programId"
              name="programId"
              value={formData.programId || ''}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.programId ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            >
              <option value="">{t('course.selectProgram')}</option>
              {programs.map((program) => (
                <option key={program.id} value={program.id}>{program.name}</option>
              ))}
            </select>
            {errors.programId && <p className="mt-1 text-sm text-red-600">{errors.programId}</p>}
          </div>
          
          {/* Duration */}
          <div>
            <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
              {t('course.duration')} *
            </label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration || ''}
              onChange={handleChange}
              placeholder="e.g., 16 weeks"
              className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
                errors.duration ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
              }`}
            />
            {errors.duration && <p className="mt-1 text-sm text-red-600">{errors.duration}</p>}
          </div>
        </div>
      </div>
      
      {/* Assignment */}
      <div className="pt-6 border-t border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">{t('course.assignment')}</h2>
        <div>
          {/* Teacher Assignment */}
          <div>
            <label htmlFor="teacherId" className="block text-sm font-medium text-gray-700">
              {t('course.assignTeacher')}
            </label>
            <select
              id="teacherId"
              name="teacherId"
              value={formData.teacherId || ''}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            >
              <option value="">{t('course.noTeacherAssigned')}</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-gray-500">{t('course.teacherAssignmentNote')}</p>
          </div>
        </div>
      </div>
      
      {/* Description */}
      <div className="pt-6 border-t border-gray-200">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            {t('course.description')}
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description || ''}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
            placeholder={t('course.descriptionPlaceholder')}
          />
        </div>
      </div>
      
      {/* Form actions */}
      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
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
          {isEditMode ? t('course.updateCourse') : t('course.createCourse')}
        </button>
      </div>
    </form>
  );
}; 