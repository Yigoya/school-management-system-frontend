import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ExamIcon } from '../../features/exams/components/ExamIcons';
import { DocumentIcon } from '../../features/documents/components/DocumentIcons';
import { CourseIcon } from '../../features/courses/components/CourseIcons';
import { AttendanceIcon } from '../../components/ui/StudentIcons';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div 
      className={`fixed inset-y-0 left-0 bg-[#1a237e] text-white transition-all duration-300 z-10 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-[#283593]">
        <h1 className={`text-xl font-bold truncate ${!isOpen && 'hidden'}`}>
          {t('app.name')}
        </h1>
        <button 
          onClick={toggleSidebar}
          className="p-1 rounded-md text-blue-200 hover:text-white hover:bg-[#283593]"
        >
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>

      <nav className="mt-5 px-2 space-y-1">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/dashboard')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <svg
            className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <span className={!isOpen ? 'hidden' : ''}>{t('dashboard')}</span>
        </Link>

        {/* Students Section */}
        <Link
          to="/students"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/students')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <svg
            className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          <span className={!isOpen ? 'hidden' : ''}>{t('students')}</span>
        </Link>

        {/* Courses Section */}
        <Link
          to="/courses"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/courses')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <CourseIcon className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`} />
          <span className={!isOpen ? 'hidden' : ''}>{t('courses')}</span>
        </Link>

        {/* Attendance Section */}
        <Link
          to="/attendance"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/attendance')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <AttendanceIcon className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`} />
          <span className={!isOpen ? 'hidden' : ''}>{t('attendance')}</span>
        </Link>

        {/* Exams Section */}
        <Link
          to="/exams"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/exams')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <ExamIcon className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`} />
          <span className={!isOpen ? 'hidden' : ''}>{t('exams')}</span>
        </Link>

        {/* Documents Section */}
        <Link
          to="/documents"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/documents')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <DocumentIcon className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`} />
          <span className={!isOpen ? 'hidden' : ''}>{t('documents')}</span>
        </Link>

        {/* Reports Section */}
        <Link
          to="/reports"
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
            isActive('/reports')
              ? 'bg-[#0d1860] text-white'
              : 'text-blue-100 hover:bg-[#283593]'
          }`}
        >
          <svg 
            className={`${isOpen ? 'mr-3' : 'mx-auto'} h-6 w-6`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" 
            />
          </svg>
          <span className={!isOpen ? 'hidden' : ''}>{t('reports')}</span>
        </Link>

        {/* Add other menu items here */}
      </nav>

      <div className="absolute bottom-0 w-full border-t border-[#283593] p-4">
        <div className={`flex items-center ${!isOpen && 'justify-center'}`}>
          <div className="h-8 w-8 rounded-full bg-[#283593] flex items-center justify-center">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          {isOpen && (
            <div className="ml-3">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-blue-200">{t('viewProfile')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 