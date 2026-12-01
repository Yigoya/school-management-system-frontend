import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from './authSlice';
import { UserRole } from '../../types/auth';
import { useMockData } from '../../hooks/useMockData';

// Mock logos
const mockLogo = 'https://via.placeholder.com/150x150.png?text=School+Logo';

/**
 * Special login page for presentation purposes
 * Provides quick access to different user roles
 */
const PresentationLogin: React.FC = () => {
  const { loginAs, isLoading, error } = useMockData();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  
  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  // Handle role selection and login
  const handleRoleSelect = async (role: UserRole) => {
    setSelectedRole(role);
    await loginAs(role);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-900 to-blue-800">
      {/* Header */}
      <div className="bg-yellow-100 text-blue-900 py-2 px-4 text-center text-sm font-medium">
        <div className="flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>Presentation Mode: Select a user role to continue</span>
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {/* Logo and header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <img src={mockLogo} alt="School Logo" className="h-20 rounded-full shadow-lg" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Ethiopian School Management System
            </h1>
            <p className="text-blue-100 text-lg">
              Demonstration Mode - Choose a Role
            </p>
          </div>
          
          {/* Role selection grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Admin Role Card */}
            <RoleCard
              title="Administrator"
              description="Full access to all system features, reports, and settings."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              onClick={() => handleRoleSelect(UserRole.ADMIN)}
              isLoading={isLoading && selectedRole === UserRole.ADMIN}
            />
            
            {/* Teacher Role Card */}
            <RoleCard
              title="Teacher"
              description="Access to courses, attendance, grades, and student information."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              }
              onClick={() => handleRoleSelect(UserRole.TEACHER)}
              isLoading={isLoading && selectedRole === UserRole.TEACHER}
            />
            
            {/* Student Role Card */}
            <RoleCard
              title="Student"
              description="Access to enrolled courses, assignments, grades, and schedule."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              }
              onClick={() => handleRoleSelect(UserRole.STUDENT)}
              isLoading={isLoading && selectedRole === UserRole.STUDENT}
            />
            
            {/* Staff Role Card */}
            <RoleCard
              title="Staff"
              description="Access to administrative tasks, reports, and basic operations."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              onClick={() => handleRoleSelect(UserRole.STAFF)}
              isLoading={isLoading && selectedRole === UserRole.STAFF}
            />
          </div>
          
          {/* Error display */}
          {error && (
            <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <div className="flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-red-700">{error}</span>
              </div>
            </div>
          )}
          
          {/* Information footer */}
          <div className="mt-8 text-center text-blue-100 text-sm">
            <p>This is a demonstration version of the Ethiopian School Management System.</p>
            <p>All data is generated for presentation purposes only.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Role selection card component
interface RoleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  isLoading: boolean;
}

const RoleCard: React.FC<RoleCardProps> = ({ title, description, icon, onClick, isLoading }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer transform hover:-translate-y-1 transition-transform"
      onClick={onClick}
    >
      <div className="p-6">
        <div className="text-indigo-700 mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <button
          disabled={isLoading}
          className="w-full py-2 px-4 bg-indigo-700 hover:bg-indigo-800 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading...
            </span>
          ) : (
            `Log in as ${title}`
          )}
        </button>
      </div>
    </div>
  );
};

export default PresentationLogin; 