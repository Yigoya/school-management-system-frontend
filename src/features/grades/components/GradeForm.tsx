import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Grade, GradeType } from '../../../types/grade';
import { 
  useCreateGradeMutation, 
  useUpdateGradeMutation, 
  useGetGradeByIdQuery,
  CreateGradeRequest,
  UpdateGradeRequest
} from '../../../services/api/gradeApi';

interface GradeFormProps {
  gradeId?: string;
  initialData?: Partial<CreateGradeRequest>;
  onSuccess: () => void;
  onCancel: () => void;
}

const GradeForm = ({ gradeId, initialData, onSuccess, onCancel }: GradeFormProps) => {
  const { t } = useTranslation();
  const isEditMode = !!gradeId;
  
  // Setup API hooks
  const [createGrade, { isLoading: isCreating }] = useCreateGradeMutation();
  const [updateGrade, { isLoading: isUpdating }] = useUpdateGradeMutation();
  const { data: gradeData, isLoading: isLoadingGrade } = useGetGradeByIdQuery(gradeId || '', { 
    skip: !isEditMode 
  });
  
  // Form state
  const [formData, setFormData] = useState<Partial<CreateGradeRequest>>({
    value: 0,
    outOf: 100,
    type: GradeType.EXAM,
    feedback: '',
    studentId: '',
    courseId: '',
    examId: '',
  });
  
  // Form validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Load grade data if in edit mode
  useEffect(() => {
    if (isEditMode && gradeData?.data) {
      const { id, createdAt, updatedAt, percentage, student, course, exam, ...rest } = gradeData.data;
      setFormData(rest);
    } else if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [isEditMode, gradeData, initialData]);
  
  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Handle number fields
    if (name === 'value' || name === 'outOf') {
      setFormData(prev => ({
        ...prev,
        [name]: value === '' ? '' : Number(value),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.value === undefined || formData.value === '') {
      newErrors.value = t('gradeValueRequired');
    } else if (isNaN(Number(formData.value)) || Number(formData.value) < 0) {
      newErrors.value = t('gradeValueInvalid');
    }
    
    if (formData.outOf === undefined || formData.outOf === '') {
      newErrors.outOf = t('gradeOutOfRequired');
    } else if (isNaN(Number(formData.outOf)) || Number(formData.outOf) <= 0) {
      newErrors.outOf = t('gradeOutOfInvalid');
    }
    
    if (!formData.type) {
      newErrors.type = t('gradeTypeRequired');
    }
    
    if (!formData.studentId) {
      newErrors.studentId = t('studentRequired');
    }
    
    if (!formData.courseId) {
      newErrors.courseId = t('courseRequired');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (isEditMode && gradeId) {
        const { studentId, courseId, examId, ...updateData } = formData as UpdateGradeRequest;
        await updateGrade({ id: gradeId, data: updateData }).unwrap();
      } else {
        await createGrade(formData as CreateGradeRequest).unwrap();
      }
      
      onSuccess();
    } catch (error) {
      console.error('Error saving grade:', error);
      setSubmitError(t('gradeSaveError'));
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Handle loading state
  if (isEditMode && isLoadingGrade) {
    return (
      <div className="flex justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{submitError}</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Student ID Field - Would normally be a dropdown selector */}
        <div>
          <label htmlFor="studentId" className="block text-sm font-medium text-gray-700">
            {t('student')} *
          </label>
          <input
            type="text"
            name="studentId"
            id="studentId"
            value={formData.studentId || ''}
            onChange={handleChange}
            disabled={isEditMode}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
          {errors.studentId && <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>}
        </div>
        
        {/* Course ID Field - Would normally be a dropdown selector */}
        <div>
          <label htmlFor="courseId" className="block text-sm font-medium text-gray-700">
            {t('course')} *
          </label>
          <input
            type="text"
            name="courseId"
            id="courseId"
            value={formData.courseId || ''}
            onChange={handleChange}
            disabled={isEditMode}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
          {errors.courseId && <p className="mt-1 text-sm text-red-600">{errors.courseId}</p>}
        </div>
        
        {/* Grade Type Field */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700">
            {t('gradeType')} *
          </label>
          <select
            id="type"
            name="type"
            value={formData.type || ''}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value="">{t('selectGradeType')}</option>
            <option value={GradeType.EXAM}>{t('exam')}</option>
            <option value={GradeType.QUIZ}>{t('quiz')}</option>
            <option value={GradeType.ASSIGNMENT}>{t('assignment')}</option>
            <option value={GradeType.PROJECT}>{t('project')}</option>
            <option value={GradeType.PARTICIPATION}>{t('participation')}</option>
            <option value={GradeType.MIDTERM}>{t('midterm')}</option>
            <option value={GradeType.FINAL}>{t('final')}</option>
            <option value={GradeType.OTHER}>{t('other')}</option>
          </select>
          {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
        </div>
        
        {/* Exam ID Field - Would normally be a dropdown selector based on course */}
        <div>
          <label htmlFor="examId" className="block text-sm font-medium text-gray-700">
            {t('exam')}
          </label>
          <input
            type="text"
            name="examId"
            id="examId"
            value={formData.examId || ''}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
        
        {/* Grade Value Field */}
        <div>
          <label htmlFor="value" className="block text-sm font-medium text-gray-700">
            {t('value')} *
          </label>
          <input
            type="number"
            name="value"
            id="value"
            min="0"
            step="0.01"
            value={formData.value === undefined ? '' : formData.value}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
          {errors.value && <p className="mt-1 text-sm text-red-600">{errors.value}</p>}
        </div>
        
        {/* Out Of Field */}
        <div>
          <label htmlFor="outOf" className="block text-sm font-medium text-gray-700">
            {t('outOf')} *
          </label>
          <input
            type="number"
            name="outOf"
            id="outOf"
            min="1"
            step="0.01"
            value={formData.outOf === undefined ? '' : formData.outOf}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
          {errors.outOf && <p className="mt-1 text-sm text-red-600">{errors.outOf}</p>}
        </div>
      </div>
      
      {/* Feedback Field */}
      <div>
        <label htmlFor="feedback" className="block text-sm font-medium text-gray-700">
          {t('feedback')}
        </label>
        <textarea
          id="feedback"
          name="feedback"
          rows={3}
          value={formData.feedback || ''}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>
      
      {/* Form Actions */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          {t('cancel')}
        </button>
        <button
          type="submit"
          disabled={isSubmitting || isCreating || isUpdating}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {isSubmitting || isCreating || isUpdating ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('saving')}
            </>
          ) : (
            isEditMode ? t('update') : t('create')
          )}
        </button>
      </div>
    </form>
  );
};

export default GradeForm; 