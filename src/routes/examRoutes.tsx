import React from 'react';
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import PrivateRoute from '../components/auth/PrivateRoute';
import MainLayout from '../components/layouts/MainLayout';

// Lazy loaded components
const ExamList = lazy(() => import('../features/exams/ExamList'));
const ExamCreate = lazy(() => import('../features/exams/ExamCreate'));
const ExamDetail = lazy(() => import('../features/exams/ExamDetail'));

const examRoutes: RouteObject[] = [
  {
    path: "exams",
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <ExamList />,
      },
      {
        path: "create",
        element: <ExamCreate />,
      },
      {
        path: ":id",
        element: <ExamDetail />,
      },
    ],
  },
];

export default examRoutes; 