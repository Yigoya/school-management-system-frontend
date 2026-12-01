import { Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Lazy load components for better performance
const ReportsList = lazy(() => import('../features/reports/ReportsList'));
const ReportDetail = lazy(() => import('../features/reports/ReportDetail'));

// Simple loading component
const Loading = () => (
  <div className="flex items-center justify-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
  </div>
);

const ReportRoutes = (
  <Route path="reports">
    <Route index element={
      <Suspense fallback={<Loading />}>
        <ReportsList />
      </Suspense>
    } />
    <Route path=":id" element={
      <Suspense fallback={<Loading />}>
        <ReportDetail />
      </Suspense>
    } />
  </Route>
);

export default ReportRoutes; 