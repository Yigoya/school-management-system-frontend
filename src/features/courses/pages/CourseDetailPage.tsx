import * as React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseByIdQuery, useDeleteCourseMutation } from '../../../services/api/courseApi';
import { SecurityIcon, CourseBookIcon, CourseScheduleIcon } from '../../../components/ui/CourseIcons';
import { Language } from '../../../types/auth';
import { UserRole } from '../../../types/auth';
import { SecurityClearance } from '../../../types/teacher';

const CourseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language.toUpperCase() as keyof typeof Language;
  
  // Mock user role and permissions (replace with actual auth context in real app)
  const userRole = UserRole.ADMIN;
  const isAdmin = userRole === UserRole.ADMIN;
  const isTeacher = userRole === UserRole.TEACHER;
  
  const { data: courseData, isLoading, error } = useGetCourseByIdQuery(id || '');
  const [deleteCourse, { isLoading: isDeleting }] = useDeleteCourseMutation();
  
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  
  const course = courseData?.data;
  
  // Get course name in current language
  const courseName = course?.name[currentLanguage as unknown as Language] || 
                     course?.name[Language.ENGLISH] || 
                     Object.values(course?.name || {})[0] || 
                     t('course.unnamed');
  
  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };
  
  const handleConfirmDelete = async () => {
    if (!id) return;
    
    try {
      await deleteCourse(id).unwrap();
      navigate('/courses');
    } catch (err) {
      // Handle error
      console.error('Failed to delete course:', err);
    }
  };
  
  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };
  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }
  
  if (error || !course) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p>{t('common.error')}: {error ? error.toString() : t('course.notFound')}</p>
          <Link 
            to="/courses"
            className="mt-2 inline-block text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            ← {t('common.backToCourses')}
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Course Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
        <div className="flex items-start mb-4 md:mb-0">
          <CourseBookIcon className="w-10 h-10 text-blue-600 mr-4 mt-1" />
          <div>
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-800 mr-3">{courseName}</h1>
              {course.securityLevel && (
                <SecurityIcon level={course.securityLevel} className="w-6 h-6" />
              )}
            </div>
            <div className="flex items-center mt-2 text-gray-600">
              <span className="mr-3 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {course.code}
              </span>
              <span className="mr-3">
                {t('course.level')}: {course.level}
              </span>
              <span>
                {t('course.credits')}: {course.credits}
              </span>
            </div>
          </div>
        </div>
        
        {isAdmin && (
          <div className="flex space-x-3">
            <Link
              to={`/courses/${course.id}/edit`}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
              {t('common.edit')}
            </Link>
            
            <button
              onClick={handleDeleteClick}
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              disabled={isDeleting}
            >
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {isDeleting ? t('common.deleting') : t('common.delete')}
            </button>
          </div>
        )}
      </div>
      
      {/* Course Content in Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - 2/3 width on large screens */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Overview */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('course.overview')}</h2>
            <p className="text-gray-700 mb-4">
              {course.description || t('course.noDescription')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">{t('course.department')}</h3>
                  <p className="text-gray-700">{course.department}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">{t('course.duration')}</h3>
                  <p className="text-gray-700">{course.duration}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">{t('course.language')}</h3>
                  <p className="text-gray-700">{t(`language.${course.language.toLowerCase()}`)}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">{t('course.program')}</h3>
                  <p className="text-gray-700">
                    {course.program ? `${course.program.name} (${course.program.code})` : t('course.noProgram')}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Schedule Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <CourseScheduleIcon className="w-6 h-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">{t('course.schedule')}</h2>
            </div>
            
            {/* Sample schedule - in a real app, this would be fetched from the API */}
            <div className="border rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('course.day')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('course.time')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('course.location')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {t('days.monday')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      09:00 - 11:00
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      Room A101
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {t('days.wednesday')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      09:00 - 11:00
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      Room A101
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Course Materials */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('course.materials')}</h2>
            
            {/* Sample materials - in a real app, these would be fetched from the API */}
            <div className="space-y-3">
              <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="h-8 w-8 text-red-500 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="text-sm font-medium text-gray-800">Course Syllabus.pdf</h3>
                    <p className="text-xs text-gray-500">PDF Document • 2.3 MB</p>
                  </div>
                </div>
                <a 
                  href="#" 
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  onClick={(e) => e.preventDefault()}
                >
                  {t('common.download')}
                </a>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="h-8 w-8 text-blue-500 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="text-sm font-medium text-gray-800">Week 1 Materials.docx</h3>
                    <p className="text-xs text-gray-500">Word Document • 1.8 MB</p>
                  </div>
                </div>
                <a 
                  href="#" 
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  onClick={(e) => e.preventDefault()}
                >
                  {t('common.download')}
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sidebar - 1/3 width on large screens */}
        <div className="space-y-6">
          {/* Instructor Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('course.instructor')}</h2>
            
            {course.teacher ? (
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800">
                    {course.teacher.user.profile.firstName} {course.teacher.user.profile.lastName}
                  </h3>
                  <p className="text-gray-600 text-sm">{course.teacher.employeeId}</p>
                  <p className="text-gray-600 text-sm">{course.teacher.user.email}</p>
                </div>
              </div>
            ) : (
              <div className="text-gray-500">{t('course.noInstructorAssigned')}</div>
            )}
          </div>
          
          {/* Security Information */}
          {course.securityLevel && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('course.securityRequirements')}</h2>
              
              <div className="flex items-center mb-4">
                <SecurityIcon level={course.securityLevel} className="w-6 h-6 mr-2" />
                <span className="text-lg font-medium">{t(`security.${course.securityLevel.toLowerCase()}`)}</span>
              </div>
              
              <p className="text-gray-700 text-sm">
                {course.securityLevel === SecurityClearance.LOW && t('security.lowDescription')}
                {course.securityLevel === SecurityClearance.MEDIUM && t('security.mediumDescription')}
                {course.securityLevel === SecurityClearance.HIGH && t('security.highDescription')}
              </p>
            </div>
          )}
          
          {/* Enrollment Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('course.enrollment')}</h2>
            
            <div className="space-y-4">
              {course.capacity && course.enrolledCount !== undefined && (
                <div>
                  <div className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>{t('course.enrolledStudents')}</span>
                    <span>{course.enrolledCount}/{course.capacity}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${
                        course.enrolledCount / course.capacity > 0.9 ? 'bg-red-600' :
                        course.enrolledCount / course.capacity > 0.7 ? 'bg-yellow-500' :
                        'bg-green-600'
                      }`}
                      style={{ width: `${Math.min(100, (course.enrolledCount / course.capacity) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              {isAdmin && (
                <Link
                  to={`/courses/${course.id}/enrollments`}
                  className="inline-flex items-center w-full justify-center px-4 py-2 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  {t('course.manageEnrollments')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                    <svg className="h-6 w-6 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">{t('course.deleteConfirmTitle')}</h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        {t('course.deleteConfirmMessage', { course: courseName })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? t('common.deleting') : t('common.delete')}
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:w-auto sm:text-sm"
                  onClick={handleCancelDelete}
                  disabled={isDeleting}
                >
                  {t('common.cancel')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetailPage; 