import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseByIdQuery } from '../../../services/api/courseApi';
import { Language } from '../../../types/auth';

// Mock data for enrolled students
const MOCK_STUDENTS = [
  { id: '1', name: 'John Smith', studentId: 'ST1001', enrolledOn: '2023-01-15' },
  { id: '2', name: 'Sarah Johnson', studentId: 'ST1002', enrolledOn: '2023-01-16' },
  { id: '3', name: 'Michael Brown', studentId: 'ST1003', enrolledOn: '2023-01-17' },
  { id: '4', name: 'Emma Davis', studentId: 'ST1004', enrolledOn: '2023-01-18' },
  { id: '5', name: 'David Wilson', studentId: 'ST1005', enrolledOn: '2023-01-19' },
];

// Mock data for available students
const MOCK_AVAILABLE_STUDENTS = [
  { id: '6', name: 'Jennifer Lee', studentId: 'ST1006' },
  { id: '7', name: 'Robert Garcia', studentId: 'ST1007' },
  { id: '8', name: 'Jessica Martinez', studentId: 'ST1008' },
  { id: '9', name: 'William Taylor', studentId: 'ST1009' },
  { id: '10', name: 'Elizabeth Anderson', studentId: 'ST1010' },
];

const CourseEnrollmentPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledStudents, setEnrolledStudents] = useState(MOCK_STUDENTS);
  const [availableStudents, setAvailableStudents] = useState(MOCK_AVAILABLE_STUDENTS);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Fetch course details
  const { data: courseData, isLoading: isLoadingCourse, error: fetchError } = useGetCourseByIdQuery(id as string);
  
  const handleBack = () => {
    navigate(`/courses/${id}`);
  };
  
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  
  const handleSelectStudent = (studentId: string) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };
  
  const handleEnrollStudents = async () => {
    if (selectedStudents.length === 0) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Move selected students from available to enrolled
      const studentsToEnroll = availableStudents.filter(student => selectedStudents.includes(student.id));
      const studentsWithEnrollDate = studentsToEnroll.map(student => ({
        ...student,
        enrolledOn: new Date().toISOString().split('T')[0]
      }));
      
      setEnrolledStudents([...enrolledStudents, ...studentsWithEnrollDate]);
      setAvailableStudents(availableStudents.filter(student => !selectedStudents.includes(student.id)));
      setSelectedStudents([]);
      
      setSuccessMessage(t('course.studentsEnrolledSuccess'));
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error enrolling students:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRemoveStudent = async (studentId: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Move student from enrolled to available
      const studentToRemove = enrolledStudents.find(student => student.id === studentId);
      if (studentToRemove) {
        const { enrolledOn, ...studentWithoutEnrollDate } = studentToRemove;
        
        setAvailableStudents([...availableStudents, studentWithoutEnrollDate]);
        setEnrolledStudents(enrolledStudents.filter(student => student.id !== studentId));
        
        setSuccessMessage(t('course.studentRemovedSuccess'));
        
        // Clear success message after 3 seconds
        setTimeout(() => {
          setSuccessMessage('');
        }, 3000);
      }
    } catch (error) {
      console.error('Error removing student:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Filter available students based on search term
  const filteredAvailableStudents = availableStudents.filter(
    student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Show loading state
  if (isLoadingCourse) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
        <p className="mt-2 text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }
  
  // Show error state
  if (fetchError || !courseData?.data) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('course.courseNotFound')}</h3>
          <p className="mt-1 text-gray-600">{t('course.courseNotFoundDesc')}</p>
          <div className="mt-6">
            <button
              onClick={() => navigate('/courses')}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('course.backToCourses')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  const course = courseData.data;
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={handleBack}
          className="mr-4 text-gray-500 hover:text-gray-700"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{t('course.manageEnrollment')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{course.name[Language.ENGLISH]}</h2>
            <p className="text-gray-500">{course.code} • {t('course.level')} {course.level}</p>
            
            <div className="mt-2 flex items-center">
              <span className="text-sm text-gray-500 mr-2">
                {t('course.capacity')}:
              </span>
              <span className="text-sm font-medium">
                {enrolledStudents.length} / {course.capacity || '∞'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Success message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{successMessage}</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enrolled Students */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">{t('course.enrolledStudents')}</h3>
            
            {enrolledStudents.length === 0 ? (
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                <p className="text-gray-500">{t('course.noEnrolledStudents')}</p>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('course.studentName')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('course.studentId')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('course.enrolledOn')}
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('common.actions')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {enrolledStudents.map((student) => (
                      <tr key={student.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {student.studentId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {student.enrolledOn}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleRemoveStudent(student.id)}
                            className="text-red-600 hover:text-red-900"
                            disabled={isLoading}
                          >
                            {t('course.remove')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
          {/* Available Students */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">{t('course.availableStudents')}</h3>
            
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('course.searchStudents')}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 pl-10"
                  value={searchTerm}
                  onChange={handleSearch}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {availableStudents.length === 0 ? (
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                <p className="text-gray-500">{t('course.noAvailableStudents')}</p>
              </div>
            ) : (
              <>
                <div className="border border-gray-200 rounded-md overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <span className="sr-only">{t('course.select')}</span>
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {t('course.studentName')}
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {t('course.studentId')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredAvailableStudents.map((student) => (
                        <tr key={student.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                              checked={selectedStudents.includes(student.id)}
                              onChange={() => handleSelectStudent(student.id)}
                              disabled={isLoading}
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {student.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {student.studentId}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleEnrollStudents}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
                    disabled={selectedStudents.length === 0 || isLoading}
                  >
                    {isLoading && (
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {t('course.enrollSelected', { count: selectedStudents.length })}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseEnrollmentPage; 