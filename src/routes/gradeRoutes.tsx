import { Route } from 'react-router-dom';
import {
  GradeList,
  GradeDetail,
  GradeCreate,
  BatchGradeEntry,
  StudentGradeReport,
  CourseGradeReport,
} from '../features/grades';

const GradeRoutes = [
  // Main grade routes
  <Route key="grades-list" path="grades" element={<GradeList />} />,
  <Route key="grades-create" path="grades/create" element={<GradeCreate />} />,
  <Route key="grades-batch" path="grades/batch" element={<BatchGradeEntry />} />,
  <Route key="grade-detail" path="grades/:id" element={<GradeDetail />} />,
  <Route key="grade-edit" path="grades/:id/edit" element={<GradeDetail />} />,
  
  // Student and course grade reports
  <Route key="student-grades" path="students/:id/grades" element={<StudentGradeReport />} />,
  <Route key="course-grades" path="courses/:id/grades" element={<CourseGradeReport />} />,
];

export default GradeRoutes; 