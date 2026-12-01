import React from 'react';
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import PrivateRoute from '../components/auth/PrivateRoute';
import MainLayout from '../components/layouts/MainLayout';

// Lazy loaded components
const DocumentList = lazy(() => import('../features/documents/DocumentList'));
const DocumentUpload = lazy(() => import('../features/documents/DocumentUpload'));
const DocumentDetail = lazy(() => import('../features/documents/DocumentDetail'));

const documentRoutes: RouteObject[] = [
  {
    path: "documents",
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <DocumentList />,
      },
      {
        path: "upload",
        element: <DocumentUpload />,
      },
      {
        path: ":id",
        element: <DocumentDetail />,
      },
    ],
  },
];

export default documentRoutes; 