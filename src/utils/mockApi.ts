import { mockLogin, mockGetCurrentUser, mockLogout, mockChangePassword } from './mockAuth';
import { mockFetchDashboardData, mockFetchNotifications } from './mockDashboard';
import { mockFetchStudents, mockFetchStudentById, mockCreateStudent, mockUpdateStudent, mockDeleteStudent, mockUploadStudentPhoto, mockGenerateStudentReport } from './mockStudents';
import { mockFetchCourses, mockFetchCourseById, mockCreateCourse, mockUpdateCourse } from './mockCourses';
import { mockFetchAttendance, mockFetchAttendanceById, mockRecordAttendance, mockBatchRecordAttendance, mockUpdateAttendance, mockGenerateAttendanceReport } from './mockAttendance';
import { mockFetchExams, mockFetchExamById, mockCreateExam, mockUpdateExam, mockSubmitExamResults } from './mockExams';
import { mockFetchDocuments, mockFetchDocumentById, mockUploadDocument, mockUpdateDocument, mockDeleteDocument } from './mockDocuments';
import { mockFetchReports, mockFetchReportById, mockCreateReport, mockUpdateReport } from './mockReports';
// Import other mock API functions as needed

// Flag to determine if mock data should be used
// Set to true by default for presentation mode
let useMockData = true;

// Function to check if mock data should be used
export const shouldUseMockData = (): boolean => {
  return useMockData;
};

// Function to set mock data flag
export const setUseMockData = (value: boolean): void => {
  useMockData = value;
};

// Create mock API object to mimic real API calls
export const mockApi = {
  auth: {
    login: mockLogin,
    getCurrentUser: mockGetCurrentUser,
    logout: mockLogout,
    changePassword: mockChangePassword
  },
  dashboard: {
    fetchDashboardData: mockFetchDashboardData,
    fetchNotifications: mockFetchNotifications
  },
  students: {
    fetchStudents: mockFetchStudents,
    fetchStudentById: mockFetchStudentById,
    createStudent: mockCreateStudent,
    updateStudent: mockUpdateStudent,
    deleteStudent: mockDeleteStudent,
    uploadPhoto: mockUploadStudentPhoto,
    generateReport: mockGenerateStudentReport
  },
  courses: {
    fetchCourses: mockFetchCourses,
    fetchCourseById: mockFetchCourseById,
    createCourse: mockCreateCourse,
    updateCourse: mockUpdateCourse
  },
  attendance: {
    fetchAttendance: mockFetchAttendance,
    fetchAttendanceById: mockFetchAttendanceById,
    recordAttendance: mockRecordAttendance,
    batchRecordAttendance: mockBatchRecordAttendance,
    updateAttendance: mockUpdateAttendance,
    generateReport: mockGenerateAttendanceReport
  },
  exams: {
    fetchExams: mockFetchExams,
    fetchExamById: mockFetchExamById,
    createExam: mockCreateExam,
    updateExam: mockUpdateExam,
    submitResults: mockSubmitExamResults
  },
  documents: {
    fetchDocuments: mockFetchDocuments,
    fetchDocumentById: mockFetchDocumentById,
    uploadDocument: mockUploadDocument,
    updateDocument: mockUpdateDocument,
    deleteDocument: mockDeleteDocument
  },
  reports: {
    fetchReports: mockFetchReports,
    fetchReportById: mockFetchReportById,
    createReport: mockCreateReport,
    updateReport: mockUpdateReport
  },
  // Add other mock API endpoints as needed
  // Example:
  // courses: {
  //   fetchCourses: mockFetchCourses,
  //   fetchCourseById: mockFetchCourseById,
  //   createCourse: mockCreateCourse,
  //   updateCourse: mockUpdateCourse
  // }
}; 