import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFetchReportByIdQuery } from '../../services/api/reportsApi';
import { FiArrowLeft, FiEdit, FiFileText, FiCalendar, FiUser } from 'react-icons/fi';
import { Report, AcademicReportData, AttendanceReportData, ExamReportData, FinancialReportData, AdministrativeReportData } from '../../types/reports';

const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data, isLoading, error } = useFetchReportByIdQuery(id!);
  const report = data?.data?.report;

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-ET', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Get a readable label for report type
  const getReportTypeLabel = (type: Report['type']) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  // Get status badge styling
  const getStatusBadgeStyle = (status: Report['status']) => {
    switch (status) {
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return '';
    }
  };

  const renderAcademicReportData = (data: AcademicReportData) => {
    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Overall Performance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Average Score</p>
              <p className="text-2xl font-bold">{data.overallPerformance.averageScore}%</p>
            </div>
            <div className="bg-green-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Passing Rate</p>
              <p className="text-2xl font-bold">{data.overallPerformance.passingRate}%</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Top Performers</p>
              <p className="text-2xl font-bold">{data.overallPerformance.topPerformers}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Need Improvement</p>
              <p className="text-2xl font-bold">{data.overallPerformance.needImprovement}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Subject Performance</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Passing Rate</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Highest Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lowest Score</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.subjectPerformance.map((subject, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{subject.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.averageScore}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.passingRate}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.highestScore}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.lowestScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Grade Performance</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Passing Rate</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Count</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.gradePerformance.map((grade, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.averageScore}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.passingRate}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.studentCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderAttendanceReportData = (data: AttendanceReportData) => {
    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Overall Attendance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Average Rate</p>
              <p className="text-2xl font-bold">{data.overallAttendance.averageRate}%</p>
            </div>
            <div className="bg-green-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Total Students</p>
              <p className="text-2xl font-bold">{data.overallAttendance.totalStudents}</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Perfect Attendance</p>
              <p className="text-2xl font-bold">{data.overallAttendance.perfectAttendance}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-md">
              <p className="text-sm text-gray-500">Chronic Absence</p>
              <p className="text-2xl font-bold">{data.overallAttendance.chronicAbsence}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium mb-4">Attendance by Grade</h3>
            <div className="space-y-2">
              {Object.entries(data.attendanceByGrade).map(([grade, rate]) => (
                <div key={grade} className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{grade}</span>
                  <div className="flex items-center">
                    <div className="w-48 bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-blue-600 h-2.5 rounded-full" 
                        style={{ width: `${rate}%` }}
                      ></div>
                    </div>
                    <span className="ml-2 text-sm text-gray-500">{rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium mb-4">Attendance by Day</h3>
            <div className="space-y-2">
              {Object.entries(data.attendanceByDay).map(([day, rate]) => (
                <div key={day} className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{day}</span>
                  <div className="flex items-center">
                    <div className="w-48 bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-green-600 h-2.5 rounded-full" 
                        style={{ width: `${rate}%` }}
                      ></div>
                    </div>
                    <span className="ml-2 text-sm text-gray-500">{rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Absence Reasons</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(data.absenceReasons).map(([reason, percentage]) => (
              <div key={reason} className="bg-gray-50 p-4 rounded-md text-center">
                <p className="text-sm text-gray-500">{reason}</p>
                <p className="text-lg font-bold">{percentage}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Render exam, financial, and administrative report data...
  // For brevity, I've only implemented the academic and attendance data renderers
  // You would implement similar renderers for the other types

  const renderReportData = (report: Report) => {
    switch (report.type) {
      case 'academic':
        return renderAcademicReportData(report.data as AcademicReportData);
      case 'attendance':
        return renderAttendanceReportData(report.data as AttendanceReportData);
      case 'exam':
        // return renderExamReportData(report.data as ExamReportData);
        return <div className="bg-white p-6 rounded-lg shadow">Exam report data visualization</div>;
      case 'financial':
        // return renderFinancialReportData(report.data as FinancialReportData);
        return <div className="bg-white p-6 rounded-lg shadow">Financial report data visualization</div>;
      case 'administrative':
        // return renderAdministrativeReportData(report.data as AdministrativeReportData);
        return <div className="bg-white p-6 rounded-lg shadow">Administrative report data visualization</div>;
      default:
        return <div>Unknown report type</div>;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
        <h3 className="font-medium">Error loading report</h3>
        <p>{(error as any)?.data?.message || 'Report not found'}</p>
        <button 
          onClick={() => navigate(-1)} 
          className="mt-2 text-red-700 hover:text-red-900"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/reports" className="inline-flex items-center text-gray-600 hover:text-gray-900">
          <FiArrowLeft className="mr-2" /> Back to Reports
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{report.title}</h1>
            <p className="text-gray-600 mb-4">{report.description}</p>
            
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <FiFileText className="mr-1" />
                <span className={`px-2 py-1 rounded-full ${getStatusBadgeStyle(report.status)}`}>
                  {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                </span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <FiCalendar className="mr-1" />
                Created: {formatDate(report.createdAt)}
              </div>
              
              {report.startDate && report.endDate && (
                <div className="flex items-center text-sm text-gray-600">
                  <FiCalendar className="mr-1" />
                  Period: {formatDate(report.startDate)} - {formatDate(report.endDate)}
                </div>
              )}
              
              <div className="flex items-center text-sm text-gray-600">
                <FiUser className="mr-1" />
                By: {report.createdBy.name}
              </div>
            </div>
          </div>
          
          {report.status === 'draft' && (
            <Link 
              to={`/reports/${report.id}/edit`}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md inline-flex items-center"
            >
              <FiEdit className="mr-2" /> Edit Report
            </Link>
          )}
        </div>
      </div>

      {renderReportData(report)}
    </div>
  );
};

export default ReportDetail; 