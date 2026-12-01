import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  useBatchCreateGradesMutation,
  BatchGradeEntry as BatchEntry,
  BatchCreateGradesRequest
} from '../../services/api/gradeApi';
import { GradeType } from '../../types/grade';

interface Student {
  id: string;
  registrationId: string;
  name: string;
  value: number | '';
  feedback: string;
}

const BatchGradeEntry = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // Mock data for students in the course - would normally come from API
  const mockStudents: Student[] = [
    { id: 'student1', registrationId: 'ST001', name: 'John Doe', value: '', feedback: '' },
    { id: 'student2', registrationId: 'ST002', name: 'Jane Smith', value: '', feedback: '' },
    { id: 'student3', registrationId: 'ST003', name: 'Robert Johnson', value: '', feedback: '' },
    { id: 'student4', registrationId: 'ST004', name: 'Emily Davis', value: '', feedback: '' },
    { id: 'student5', registrationId: 'ST005', name: 'Michael Wilson', value: '', feedback: '' },
  ];
  
  // State
  const [courseId, setCourseId] = useState('');
  const [examId, setExamId] = useState('');
  const [gradeType, setGradeType] = useState<GradeType>(GradeType.ASSIGNMENT);
  const [outOf, setOutOf] = useState<number | ''>(100);
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isAllValid, setIsAllValid] = useState(false);

  // API hook
  const [batchCreateGrades, { isLoading }] = useBatchCreateGradesMutation();
  
  // Validate form whenever inputs change
  useEffect(() => {
    validateForm();
  }, [courseId, gradeType, outOf, students]);
  
  // Validate all form fields
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!courseId) {
      newErrors.courseId = t('courseRequired');
    }
    
    if (!gradeType) {
      newErrors.gradeType = t('gradeTypeRequired');
    }
    
    if (outOf === '' || isNaN(Number(outOf)) || Number(outOf) <= 0) {
      newErrors.outOf = t('validOutOfRequired');
    }
    
    // Validate student grades
    let hasEmptyValues = false;
    let hasInvalidValues = false;
    
    students.forEach((student, index) => {
      if (student.value === '') {
        hasEmptyValues = true;
        newErrors[`student_${index}`] = t('gradeRequired');
      } else if (isNaN(Number(student.value)) || Number(student.value) < 0 || Number(student.value) > Number(outOf)) {
        hasInvalidValues = true;
        newErrors[`student_${index}`] = t('invalidGradeValue');
      }
    });
    
    setErrors(newErrors);
    setIsAllValid(Object.keys(newErrors).length === 0);
    
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle input changes for students
  const handleStudentChange = (index: number, field: 'value' | 'feedback', value: string | number) => {
    const updatedStudents = [...students];
    
    if (field === 'value') {
      // Allow empty string or convert to number
      updatedStudents[index][field] = value === '' ? '' : Number(value);
    } else {
      updatedStudents[index][field] = value as string;
    }
    
    setStudents(updatedStudents);
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      // Prepare grades data
      const grades: BatchEntry[] = students
        .filter(student => student.value !== '')
        .map(student => ({
          studentId: student.id,
          value: Number(student.value),
          feedback: student.feedback || undefined
        }));
      
      const batchData: BatchCreateGradesRequest = {
        courseId,
        examId: examId || undefined,
        type: gradeType,
        outOf: Number(outOf),
        grades
      };
      
      await batchCreateGrades(batchData).unwrap();
      navigate('/grades', { state: { batchSuccess: true } });
    } catch (error) {
      console.error('Error creating batch grades:', error);
      setErrors({
        submit: t('errorSavingGrades')
      });
    }
  };
  
  // Handle cancel button
  const handleCancel = () => {
    navigate('/grades');
  };
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('batchGradeEntry')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Course Selection */}
              <div>
                <label htmlFor="courseId" className="block text-sm font-medium text-gray-700">
                  {t('course')} *
                </label>
                <select
                  id="courseId"
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  required
                >
                  <option value="">{t('selectCourse')}</option>
                  {/* Mock course options - would normally come from API */}
                  <option value="course1">MATH101 - Basic Mathematics</option>
                  <option value="course2">ENG201 - English Grammar</option>
                  <option value="course3">COMP101 - Computer Basics</option>
                </select>
                {errors.courseId && <p className="mt-1 text-sm text-red-600">{errors.courseId}</p>}
              </div>
              
              {/* Grade Type */}
              <div>
                <label htmlFor="gradeType" className="block text-sm font-medium text-gray-700">
                  {t('gradeType')} *
                </label>
                <select
                  id="gradeType"
                  value={gradeType}
                  onChange={(e) => setGradeType(e.target.value as GradeType)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  required
                >
                  <option value={GradeType.ASSIGNMENT}>{t('assignment')}</option>
                  <option value={GradeType.QUIZ}>{t('quiz')}</option>
                  <option value={GradeType.EXAM}>{t('exam')}</option>
                  <option value={GradeType.PROJECT}>{t('project')}</option>
                  <option value={GradeType.MIDTERM}>{t('midterm')}</option>
                  <option value={GradeType.FINAL}>{t('final')}</option>
                  <option value={GradeType.PARTICIPATION}>{t('participation')}</option>
                  <option value={GradeType.OTHER}>{t('other')}</option>
                </select>
                {errors.gradeType && <p className="mt-1 text-sm text-red-600">{errors.gradeType}</p>}
              </div>
              
              {/* Exam Selection - Only show if grade type is EXAM, MIDTERM, or FINAL */}
              {(gradeType === GradeType.EXAM || gradeType === GradeType.MIDTERM || gradeType === GradeType.FINAL) && (
                <div>
                  <label htmlFor="examId" className="block text-sm font-medium text-gray-700">
                    {t('exam')}
                  </label>
                  <select
                    id="examId"
                    value={examId}
                    onChange={(e) => setExamId(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  >
                    <option value="">{t('selectExam')}</option>
                    {/* Mock exam options - would normally come from API based on course */}
                    <option value="exam1">Midterm Exam</option>
                    <option value="exam2">Final Exam</option>
                    <option value="exam3">Quiz 1</option>
                  </select>
                </div>
              )}
              
              {/* Out Of (Maximum Points) */}
              <div>
                <label htmlFor="outOf" className="block text-sm font-medium text-gray-700">
                  {t('outOf')} *
                </label>
                <input
                  type="number"
                  id="outOf"
                  value={outOf}
                  onChange={(e) => setOutOf(e.target.value === '' ? '' : Number(e.target.value))}
                  min="1"
                  className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  required
                />
                {errors.outOf && <p className="mt-1 text-sm text-red-600">{errors.outOf}</p>}
              </div>
            </div>
          </div>
          
          {/* Student Grades Section */}
          <div className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">{t('studentGrades')}</h2>
            
            {errors.submit && (
              <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{errors.submit}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('student')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('id')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('score')} *
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('feedback')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {students.map((student, index) => (
                    <tr key={student.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {student.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {student.registrationId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <input
                            type="number"
                            min="0"
                            max={outOf === '' ? undefined : outOf}
                            value={student.value}
                            onChange={(e) => handleStudentChange(index, 'value', e.target.value === '' ? '' : Number(e.target.value))}
                            className="block w-20 border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                          />
                          {outOf !== '' && (
                            <span className="ml-2 text-gray-500">/ {outOf}</span>
                          )}
                        </div>
                        {errors[`student_${index}`] && (
                          <p className="mt-1 text-sm text-red-600">{errors[`student_${index}`]}</p>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <input
                          type="text"
                          value={student.feedback}
                          onChange={(e) => handleStudentChange(index, 'feedback', e.target.value)}
                          placeholder={t('optionalFeedback')}
                          className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Form Actions */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isLoading || !isAllValid}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t('saving')}
                </>
              ) : (
                t('submitGrades')
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BatchGradeEntry; 