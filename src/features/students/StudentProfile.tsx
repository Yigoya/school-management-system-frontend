import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectUser } from '../../features/auth/authSlice';
import { useGetStudentQuery } from '../../services/api/studentApi';
import { 
  StudentIcon, 
  PrisonIcon, 
  SecurityIcon,
  CalendarIcon,
  EditIcon,
  DocumentIcon,
  GraduationCapIcon,
  AttendanceIcon,
  TimeIcon,
  InfoIcon,
} from '../../components/ui/StudentIcons';
import StudentPersonalInfo from './components/StudentPersonalInfo';
import StudentInmateDetails from './components/StudentInmateDetails';
import StudentAcademicProgress from './components/StudentAcademicProgress';
import StudentAttendance from './components/StudentAttendance';
import StudentBehavior from './components/StudentBehavior';
import StudentDocuments from './components/StudentDocuments';

const StudentProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const currentUser = useSelector(selectUser);
  
  const [activeTab, setActiveTab] = useState('personal');
  
  // Get student data
  const { 
    data: studentData, 
    isLoading, 
    isError, 
    refetch 
  } = useGetStudentQuery(id || '');
  
  // Check if user has access to inmate details
  const hasInmateAccess = currentUser?.role === 'ADMIN' || currentUser?.role === 'TEACHER';
  
  // Calculate days until release
  const calculateDaysUntilRelease = () => {
    if (!studentData?.data.inmateInfo.sentenceEnd) return null;
    
    const today = new Date();
    const releaseDate = new Date(studentData.data.inmateInfo.sentenceEnd);
    const diffTime = releaseDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays > 0 ? diffDays : 0;
  };
  
  // Calculate sentence progress
  const calculateSentenceProgress = () => {
    if (!studentData?.data.inmateInfo.sentenceStart || !studentData?.data.inmateInfo.sentenceEnd) {
      return 0;
    }
    
    const startDate = new Date(studentData.data.inmateInfo.sentenceStart);
    const endDate = new Date(studentData.data.inmateInfo.sentenceEnd);
    const today = new Date();
    
    const totalDays = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
    const daysServed = (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
    
    return Math.min(Math.max(Math.round((daysServed / totalDays) * 100), 0), 100);
  };
  
  // Security level color
  const getSecurityColor = (level: number) => {
    switch (level) {
      case 1: return 'text-green-600';
      case 2: return 'text-blue-600';
      case 3: return 'text-yellow-600';
      case 4: return 'text-orange-600';
      case 5: return 'text-red-600';
      default: return 'text-gray-600';
    }
  };
  
  // Security level label
  const getSecurityLabel = (level: number) => {
    switch (level) {
      case 1: return t('minimum');
      case 2: return t('low');
      case 3: return t('medium');
      case 4: return t('high');
      case 5: return t('maximum');
      default: return t('unknown');
    }
  };
  
  // Student not found
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-white rounded-lg shadow-md">
        <div className="text-red-500 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('studentNotFound')}</h2>
        <p className="text-gray-600 mb-6">{t('studentNotFoundDescription')}</p>
        <div className="flex space-x-4">
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#1a237e] text-white rounded-md hover:bg-[#0d1860] transition-colors"
          >
            {t('tryAgain')}
          </button>
          <Link
            to="/students"
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {t('backToStudents')}
          </Link>
        </div>
      </div>
    );
  }
  
  if (isLoading || !studentData) {
    return (
      <div className="flex justify-center items-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1a237e]"></div>
        <span className="ml-3 text-lg text-gray-700">{t('loading')}</span>
      </div>
    );
  }
  
  const student = studentData.data;
  const daysUntilRelease = calculateDaysUntilRelease();
  const sentenceProgress = calculateSentenceProgress();
  
  return (
    <div className="space-y-6">
      {/* Student header card */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-[#1a237e] to-[#283593] text-white">
          <div className="flex justify-between">
            <h1 className="text-2xl font-bold flex items-center">
              <StudentIcon className="w-6 h-6 mr-2" />
              {t('studentProfile')}
            </h1>
            <Link
              to={`/students/${id}/edit`}
              className="flex items-center bg-[#ffd700] text-[#1a237e] px-4 py-2 rounded-md font-medium hover:bg-yellow-300 transition-colors"
            >
              <EditIcon className="w-5 h-5 mr-1" />
              {t('editStudent')}
            </Link>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col md:flex-row">
            {/* Student photo and basic info */}
            <div className="md:w-1/3 flex flex-col items-center mb-6 md:mb-0">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#1a237e] mb-4">
                {student.user.profile.photoUrl ? (
                  <img 
                    src={student.user.profile.photoUrl} 
                    alt={`${student.user.profile.firstName} ${student.user.profile.lastName}`}
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <div className="w-full h-full bg-[#1a237e] flex items-center justify-center text-white text-3xl font-bold">
                    {student.user.profile.firstName.charAt(0)}
                    {student.user.profile.lastName.charAt(0)}
                  </div>
                )}
              </div>
              
              <h2 className="text-xl font-bold text-gray-800 text-center">
                {student.user.profile.firstName} {student.user.profile.lastName}
              </h2>
              
              <p className="text-gray-500 text-center mb-2">{student.user.email}</p>
              
              <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                <PrisonIcon className="w-4 h-4" />
                <span>{t('inmateID')}: {student.inmateInfo.inmateId}</span>
              </div>
              
              <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                <StudentIcon className="w-4 h-4" />
                <span>{t('registrationID')}: {student.registrationId}</span>
              </div>
              
              <div className={`flex items-center space-x-1 text-sm font-medium ${getSecurityColor(student.inmateInfo.securityLevel)}`}>
                <SecurityIcon className="w-4 h-4" />
                <span>
                  {t('securityLevel')}: {student.inmateInfo.securityLevel} - {getSecurityLabel(student.inmateInfo.securityLevel)}
                </span>
              </div>
            </div>
            
            {/* Sentence and educational progress */}
            <div className="md:w-2/3 md:pl-8 md:border-l border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sentence details */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-3">
                    <TimeIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
                    {t('sentenceInformation')}
                  </h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('sentenceStart')}:</span>
                      <span className="text-sm font-medium">
                        {new Date(student.inmateInfo.sentenceStart).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('sentenceEnd')}:</span>
                      <span className="text-sm font-medium">
                        {new Date(student.inmateInfo.sentenceEnd).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('crimeType')}:</span>
                      <span className="text-sm font-medium">
                        {t(student.inmateInfo.crimeType.toLowerCase())}
                      </span>
                    </div>
                    
                    {daysUntilRelease !== null && (
                      <div className="pt-2 mt-2 border-t border-gray-200">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-[#1a237e]">{daysUntilRelease}</div>
                          <div className="text-sm text-gray-600">{t('daysUntilRelease')}</div>
                        </div>
                        
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div 
                              className="bg-[#1a237e] h-2.5 rounded-full" 
                              style={{ width: `${sentenceProgress}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>{t('sentenceProgress')}: {sentenceProgress}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Educational progress */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-3">
                    <GraduationCapIcon className="w-5 h-5 mr-2 text-[#1a237e]" />
                    {t('educationInformation')}
                  </h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('enrollmentDate')}:</span>
                      <span className="text-sm font-medium">
                        {new Date(student.enrollmentDate).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('currentSemester')}:</span>
                      <span className="text-sm font-medium">
                        {student.currentSemester}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t('status')}:</span>
                      <span className={`text-sm font-medium ${student.user.isActive ? 'text-green-600' : 'text-red-600'}`}>
                        {student.user.isActive ? t('active') : t('inactive')}
                      </span>
                    </div>
                    
                    <div className="pt-2 mt-2 border-t border-gray-200">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#1a237e]">
                          {/* This would be dynamic in a real application */}
                          3.5
                        </div>
                        <div className="text-sm text-gray-600">{t('gpa')}</div>
                      </div>
                      
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className="bg-green-500 h-2.5 rounded-full" 
                            style={{ width: '70%' }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>{t('courseProgress')}: 70%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs navigation */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex overflow-x-auto" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('personal')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'personal'
                  ? 'border-[#1a237e] text-[#1a237e]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <StudentIcon className="w-5 h-5 mr-2" />
                {t('personalInformation')}
              </div>
            </button>
            
            {hasInmateAccess && (
              <button
                onClick={() => setActiveTab('inmate')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === 'inmate'
                    ? 'border-[#1a237e] text-[#1a237e]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <PrisonIcon className="w-5 h-5 mr-2" />
                  {t('inmateDetails')}
                </div>
              </button>
            )}
            
            <button
              onClick={() => setActiveTab('academic')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'academic'
                  ? 'border-[#1a237e] text-[#1a237e]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <GraduationCapIcon className="w-5 h-5 mr-2" />
                {t('academicProgress')}
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('attendance')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'attendance'
                  ? 'border-[#1a237e] text-[#1a237e]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <AttendanceIcon className="w-5 h-5 mr-2" />
                {t('attendanceRecord')}
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('behavior')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'behavior'
                  ? 'border-[#1a237e] text-[#1a237e]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <InfoIcon className="w-5 h-5 mr-2" />
                {t('behaviorAndParticipation')}
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'documents'
                  ? 'border-[#1a237e] text-[#1a237e]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <DocumentIcon className="w-5 h-5 mr-2" />
                {t('documentsAndRecords')}
              </div>
            </button>
          </nav>
        </div>
        
        {/* Tab content */}
        <div className="p-6">
          {activeTab === 'personal' && (
            <StudentPersonalInfo student={student} />
          )}
          
          {activeTab === 'inmate' && hasInmateAccess && (
            <StudentInmateDetails student={student} />
          )}
          
          {activeTab === 'academic' && (
            <StudentAcademicProgress student={student} />
          )}
          
          {activeTab === 'attendance' && (
            <StudentAttendance student={student} />
          )}
          
          {activeTab === 'behavior' && (
            <StudentBehavior student={student} />
          )}
          
          {activeTab === 'documents' && (
            <StudentDocuments student={student} />
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile; 