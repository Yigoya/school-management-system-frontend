import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Exam, ExamType } from '../../../types/exam';
import { 
  useCreateExamMutation, 
  useUpdateExamMutation,
  CreateExamRequest,
  UpdateExamRequest 
} from '../../../services/api/examApi';

interface ExamFormProps {
  exam?: Exam;
  courseOptions: { id: string; name: string }[];
  teacherOptions: { id: string; name: string }[];
  onSuccess: () => void;
  onCancel: () => void;
}

const ExamForm: React.FC<ExamFormProps> = ({
  exam,
  courseOptions,
  teacherOptions,
  onSuccess,
  onCancel
}) => {
  const { t } = useTranslation();
  const isEditMode = !!exam;
  
  // Form state
  const [formData, setFormData] = useState<CreateExamRequest | UpdateExamRequest>({
    title: exam?.title || '',
    description: exam?.description || '',
    type: exam?.type || ExamType.WRITTEN,
    totalMarks: exam?.totalMarks || 100,
    passingMarks: exam?.passingMarks || 40,
    duration: exam?.duration || 60,
    scheduledAt: exam?.scheduledAt ? new Date(exam.scheduledAt).toISOString().split('T')[0] : '',
    instructions: exam?.instructions || '',
    courseId: exam?.courseId || '',
    invigilatorId: exam?.invigilatorId || '',
  });
  
  // Form error state
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // RTK Query mutations
  const [createExam, { isLoading: isCreating }] = useCreateExamMutation();
  const [updateExam, { isLoading: isUpdating }] = useUpdateExamMutation();
  
  const isLoading = isCreating || isUpdating;
  
  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    // Convert number inputs to numbers
    const processedValue = type === 'number' ? Number(value) : value;
    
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
  
  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title) {
      newErrors.title = t('titleRequired');
    }
    
    if (!formData.type) {
      newErrors.type = t('typeRequired');
    }
    
    if (!formData.totalMarks) {
      newErrors.totalMarks = t('totalMarksRequired');
    } else if (formData.totalMarks <= 0) {
      newErrors.totalMarks = t('totalMarksMustBePositive');
    }
    
    if (formData.passingMarks === undefined || formData.passingMarks === null) {
      newErrors.passingMarks = t('passingMarksRequired');
    } else if (formData.passingMarks < 0) {
      newErrors.passingMarks = t('passingMarksMustBePositive');
    } else if (formData.passingMarks > formData.totalMarks) {
      newErrors.passingMarks = t('passingMarksCannotExceedTotal');
    }
    
    if (!formData.scheduledAt) {
      newErrors.scheduledAt = t('scheduledAtRequired');
    }
    
    if (!formData.courseId && !isEditMode) {
      newErrors.courseId = t('courseRequired');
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
      if (isEditMode && exam) {
        await updateExam({
          id: exam.id,
          data: formData as UpdateExamRequest
        }).unwrap();
      } else {
        await createExam(formData as CreateExamRequest).unwrap();
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving exam:', error);
      setErrors({
        ...errors,
        form: t('errorSavingExam')
      });
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General error message */}
      {errors.form && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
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
      
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          {t('examTitle')} *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
            errors.title ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
          }`}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>
      
      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          {t('description')}
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={formData.description || ''}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>
      
      {/* Two-column layout for type and course */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Exam Type */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700">
            {t('examType')} *
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.type ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            }`}
          >
            <option value="">{t('selectExamType')}</option>
            <option value={ExamType.WRITTEN}>{t('examTypeWritten')}</option>
            <option value={ExamType.ORAL}>{t('examTypeOral')}</option>
            <option value={ExamType.PRACTICAL}>{t('examTypePractical')}</option>
            <option value={ExamType.MULTIPLE_CHOICE}>{t('examTypeMultipleChoice')}</option>
            <option value={ExamType.MIXED}>{t('examTypeMixed')}</option>
          </select>
          {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
        </div>
        
        {/* Course */}
        <div>
          <label htmlFor="courseId" className="block text-sm font-medium text-gray-700">
            {t('course')} {!isEditMode && '*'}
          </label>
          <select
            id="courseId"
            name="courseId"
            value={formData.courseId || ''}
            onChange={handleChange}
            disabled={isEditMode}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.courseId ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            } ${isEditMode ? 'bg-gray-100' : ''}`}
          >
            <option value="">{t('selectCourse')}</option>
            {courseOptions.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
          {errors.courseId && <p className="mt-1 text-sm text-red-600">{errors.courseId}</p>}
          {isEditMode && (
            <p className="mt-1 text-xs text-gray-500">{t('cannotChangeCourse')}</p>
          )}
        </div>
      </div>
      
      {/* Three-column layout for marks and duration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Marks */}
        <div>
          <label htmlFor="totalMarks" className="block text-sm font-medium text-gray-700">
            {t('totalMarks')} *
          </label>
          <input
            type="number"
            id="totalMarks"
            name="totalMarks"
            min="1"
            value={formData.totalMarks || ''}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.totalMarks ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            }`}
          />
          {errors.totalMarks && <p className="mt-1 text-sm text-red-600">{errors.totalMarks}</p>}
        </div>
        
        {/* Passing Marks */}
        <div>
          <label htmlFor="passingMarks" className="block text-sm font-medium text-gray-700">
            {t('passingMarks')} *
          </label>
          <input
            type="number"
            id="passingMarks"
            name="passingMarks"
            min="0"
            value={formData.passingMarks || ''}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.passingMarks ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            }`}
          />
          {errors.passingMarks && <p className="mt-1 text-sm text-red-600">{errors.passingMarks}</p>}
        </div>
        
        {/* Duration */}
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
            {t('durationMinutes')}
          </label>
          <input
            type="number"
            id="duration"
            name="duration"
            min="0"
            value={formData.duration || ''}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
      </div>
      
      {/* Two-column layout for date and invigilator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Scheduled Date */}
        <div>
          <label htmlFor="scheduledAt" className="block text-sm font-medium text-gray-700">
            {t('scheduledDate')} *
          </label>
          <input
            type="datetime-local"
            id="scheduledAt"
            name="scheduledAt"
            value={formData.scheduledAt || ''}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm ${
              errors.scheduledAt ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
            }`}
          />
          {errors.scheduledAt && <p className="mt-1 text-sm text-red-600">{errors.scheduledAt}</p>}
        </div>
        
        {/* Invigilator */}
        <div>
          <label htmlFor="invigilatorId" className="block text-sm font-medium text-gray-700">
            {t('invigilator')}
          </label>
          <select
            id="invigilatorId"
            name="invigilatorId"
            value={formData.invigilatorId || ''}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value="">{t('selectInvigilator')}</option>
            {teacherOptions.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Instructions */}
      <div>
        <label htmlFor="instructions" className="block text-sm font-medium text-gray-700">
          {t('instructions')}
        </label>
        <textarea
          id="instructions"
          name="instructions"
          rows={4}
          value={formData.instructions || ''}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          placeholder={t('examInstructionsPlaceholder')}
        />
      </div>
      
      {/* Form actions */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          disabled={isLoading}
        >
          {t('cancel')}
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
          {isEditMode ? t('updateExam') : t('createExam')}
        </button>
      </div>
    </form>
  );
};

export default ExamForm; 