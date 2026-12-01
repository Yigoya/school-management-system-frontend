import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import './i18n/i18n';
import './index.css';
import { lazy, Suspense, useEffect } from 'react';

// Initialize mock data right at import time
import { setUseMockData } from './utils/mockApi';
setUseMockData(true); // Enable mock data globally

// Layouts
import MainLayout from './components/layouts/MainLayout';

// Auth components
import Login from './features/auth/Login';
import PresentationLogin from './features/auth/PresentationLogin';
import NotFound from './components/layouts/NotFound';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Unauthorized from './components/auth/Unauthorized';
import ChangePassword from './features/auth/ChangePassword';

// Pages
import Dashboard from './features/dashboard/Dashboard';

// Student Management
import StudentList from './features/students/StudentList';
import StudentProfile from './features/students/StudentProfile';
import StudentForm from './features/students/StudentForm';
import StudentAcademicInfo from './features/students/components/StudentAcademicInfo';
import StudentBehavioralRecord from './features/students/components/StudentBehavioralRecord';
import StudentReleasePreparation from './features/students/components/StudentReleasePreparation';
import StudentReports from './features/students/components/StudentReports';

// Teacher Management
import TeacherList from './features/teacher/TeacherList';
import TeacherProfile from './features/teacher/TeacherProfile';

// Staff Management
import StaffList from './features/staff/StaffList';
import StaffProfile from './features/staff/StaffProfile';

// Routes
import GradeRoutes from './routes/gradeRoutes';
import AttendanceRoutes from './routes/attendanceRoutes';
import ReportRoutes from './routes/reportRoutes';

// Attendance Management
import AttendanceList from './features/attendance/AttendanceList';
import AttendanceDetail from './features/attendance/AttendanceDetail';
import AttendanceReports from './features/attendance/AttendanceReports';
import RecordAttendance from './features/attendance/RecordAttendance';
import EditAttendance from './features/attendance/EditAttendance';

// Lazy load components
const ExamList = lazy(() => import('./features/exams/ExamList'));
const ExamCreate = lazy(() => import('./features/exams/ExamCreate'));
const ExamDetail = lazy(() => import('./features/exams/ExamDetail'));

const DocumentList = lazy(() => import('./features/documents/DocumentList'));
const DocumentUpload = lazy(() => import('./features/documents/DocumentUpload'));
const DocumentDetail = lazy(() => import('./features/documents/DocumentDetail'));

// Course Management pages
const CourseListPage = lazy(() => import('./features/courses/pages/CourseListPage'));
const CourseDetailPage = lazy(() => import('./features/courses/pages/CourseDetailPage'));
const CourseCreatePage = lazy(() => import('./features/courses/pages/CourseCreatePage'));
const CourseEditPage = lazy(() => import('./features/courses/pages/CourseEditPage'));
const CourseSchedulePage = lazy(() => import('./features/courses/pages/CourseSchedulePage'));
const CourseMaterialsPage = lazy(() => import('./features/courses/pages/CourseMaterialsPage'));
const CourseEnrollmentPage = lazy(() => import('./features/courses/pages/CourseEnrollmentPage'));

// Initialize mock data
import { useMockData } from './hooks/useMockData';

// Loading component for Suspense
const Loading = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
  </div>
);

// Create unauthorized page component 
const UnauthorizedPage = () => <Unauthorized />;

const App: React.FC = () => {
  // Initialize mock data for presentation
  const { isLoading: isMockDataLoading } = useMockData();

  // Additional debug message for mock data
  useEffect(() => {
    console.log('App initialized with mock data enabled for presentation');
  }, []);

  if (isMockDataLoading) {
    return <Loading />;
  }

  return (
    <Provider store={store}>
      <Router>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/presentation-login" element={<PresentationLogin />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            
            {/* Protected routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile/change-password" element={<ChangePassword />} />
              
              {/* Student Management Routes */}
              <Route path="students" element={<StudentList />} />
              <Route path="students/:id" element={<StudentProfile />} />
              <Route path="students/create" element={<StudentForm />} />
              <Route path="students/:id/edit" element={<StudentForm />} />
              <Route path="students/:id/academic" element={<StudentAcademicInfo />} />
              <Route path="students/:id/behavioral" element={<StudentBehavioralRecord />} />
              <Route path="students/:id/release" element={<StudentReleasePreparation />} />
              <Route path="students/reports" element={<StudentReports />} />
              
              {/* Teacher Management Routes */}
              <Route path="teachers" element={<TeacherList />} />
              <Route path="teachers/:id" element={<TeacherProfile />} />
              <Route path="teachers/create" element={<div>Create Teacher</div>} />
              <Route path="teachers/:id/edit" element={<div>Edit Teacher</div>} />
              <Route path="teachers/:id/schedule" element={<TeacherProfile />} />
              <Route path="teachers/:id/metrics" element={<TeacherProfile />} />
              
              {/* Staff Management Routes */}
              <Route path="staff" element={<StaffList />} />
              <Route path="staff/:id" element={<StaffProfile />} />
              <Route path="staff/create" element={<div>Create Staff Member</div>} />
              <Route path="staff/:id/edit" element={<div>Edit Staff Member</div>} />
              <Route path="staff/:id/metrics" element={<StaffProfile />} />
              
              {/* Grades Management Routes */}
              {GradeRoutes}
              
              {/* Attendance Management Routes */}
              {AttendanceRoutes}
              
              {/* Exams Management Routes */}
              <Route path="exams">
                <Route index element={<ExamList />} />
                <Route path="create" element={<ExamCreate />} />
                <Route path=":id" element={<ExamDetail />} />
              </Route>
              
              {/* Documents Management Routes */}
              <Route path="documents">
                <Route index element={<DocumentList />} />
                <Route path="upload" element={<DocumentUpload />} />
                <Route path=":id" element={<DocumentDetail />} />
              </Route>
              
              {/* Course Management Routes */}
              <Route path="courses">
                <Route index element={<CourseListPage />} />
                <Route path="create" element={<CourseCreatePage />} />
                <Route path=":id" element={<CourseDetailPage />} />
                <Route path=":id/edit" element={<CourseEditPage />} />
                <Route path=":id/schedule" element={<CourseSchedulePage />} />
                <Route path=":id/materials" element={<CourseMaterialsPage />} />
                <Route path=":id/enrollment" element={<CourseEnrollmentPage />} />
              </Route>
              
              {/* Reports Routes */}
              {ReportRoutes}
            </Route>
            
            {/* Not found route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </Provider>
  );
};

export default App;
