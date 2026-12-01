import React from 'react';
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import MainLayout from '../components/layouts/MainLayout';

// Lazy load course pages
const CourseListPage = lazy(() => import('../features/courses/pages/CourseListPage'));
const CourseDetailPage = lazy(() => import('../features/courses/pages/CourseDetailPage'));
const CourseCreatePage = lazy(() => import('../features/courses/pages/CourseCreatePage'));
const CourseEditPage = lazy(() => import('../features/courses/pages/CourseEditPage'));
const CourseSchedulePage = lazy(() => import('../features/courses/pages/CourseSchedulePage'));
const CourseMaterialsPage = lazy(() => import('../features/courses/pages/CourseMaterialsPage'));
const CourseEnrollmentPage = lazy(() => import('../features/courses/pages/CourseEnrollmentPage'));

export const courseRoutes: RouteObject[] = [
  {
    path: '/courses',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <CourseListPage />,
      },
      {
        path: 'create',
        element: <CourseCreatePage />,
      },
      {
        path: ':id',
        element: <CourseDetailPage />,
      },
      {
        path: ':id/edit',
        element: <CourseEditPage />,
      },
      {
        path: ':id/schedule',
        element: <CourseSchedulePage />,
      },
      {
        path: ':id/materials',
        element: <CourseMaterialsPage />,
      },
      {
        path: ':id/enrollment',
        element: <CourseEnrollmentPage />,
      },
    ],
  },
]; 