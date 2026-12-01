import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useBatchRecordAttendanceMutation } from '../../services/api/attendanceApi';
import { AttendanceStatus } from '../../types/attendance';

// UI Components
import Spinner from '../../components/ui/Spinner';
import ErrorAlert from '../../components/ui/ErrorAlert';
import AttendanceStatusBadge from './components/AttendanceStatusBadge';
import { AttendanceIcon } from '../../components/ui/StudentIcons';

// Mock data for demonstration - in a real app, you'd fetch this from the API
const mockStudents = [
  { id: 'student1', name: 'John Doe' },
  { id: 'student2', name: 'Jane Smith' },
  { id: 'student3', name: 'Michael Johnson' },
  { id: 'student4', name: 'Sarah Williams' },
  { id: 'student5', name: 'Robert Brown' },
];

const mockCourses = [
  { id: 'course1', code: 'CS101', name: 'Introduction to Computer Science' },
  { id: 'course2', code: 'MATH201', name: 'Advanced Mathematics' },
  { id: 'course3', code: 'ENG101', name: 'English Composition' },
];

interface StudentAttendance {
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
  notes: string;
}

const RecordAttendance: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // State
  const [courseId, setCourseId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [studentsAttendance, setStudentsAttendance] = useState<StudentAttendance[]>([]);
  const [selectAll, setSelectAll] = useState<AttendanceStatus | ''>('');
  
  // API mutations
  const [batchRecordAttendance, { isLoading: isBatchRecording, error }] = useBatchRecordAttendanceMutation();
  
  // Effects
  useEffect(() => {
    // Initialize students attendance with PRESENT status
    if (courseId) {
      setStudentsAttendance(
        mockStudents.map(student => ({
          studentId: student.id,
          studentName: student.name,
          status: 'PRESENT',
          notes: '',
        }))
      );
    } else {
      setStudentsAttendance([]);
    }
  }, [courseId]);
  
  // Handlers
  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCourseId(e.target.value);
  };
  
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
  };
  
  const handleStatusChange = (index: number, status: AttendanceStatus) => {
    const newStudentsAttendance = [...studentsAttendance];
    newStudentsAttendance[index].status = status;
    setStudentsAttendance(newStudentsAttendance);
  };
  
  const handleNotesChange = (index: number, notes: string) => {
    const newStudentsAttendance = [...studentsAttendance];
    newStudentsAttendance[index].notes = notes;
    setStudentsAttendance(newStudentsAttendance);
  };
  
  const handleSelectAll = (status: AttendanceStatus) => {
    setSelectAll(status);
    setStudentsAttendance(studentsAttendance.map(student => ({
      ...student,
      status,
    })));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!courseId || !date || studentsAttendance.length === 0) {
      return;
    }
    
    try {
      // Use batch API to record attendance for all students
      await batchRecordAttendance({
        date,
        courseId,
        attendances: studentsAttendance.map(student => ({
          studentId: student.studentId,
          status: student.status,
          notes: student.notes || undefined,
        })),
      }).unwrap();
      
      // Navigate back to attendance list on success
      navigate('/attendance');
    } catch (error) {
      console.error('Failed to record attendance:', error);
    }
  };
  
  const handleCancel = () => {
    navigate('/attendance');
  };
  
  if (error) {
    return <ErrorAlert message={t('errorRecordingAttendance')} onRetry={() => navigate('/attendance')} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('recordAttendance')}</h1>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">
                {t('course')} *
              </label>
              <select
                id="courseId"
                name="courseId"
                value={courseId}
                onChange={handleCourseChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                required
              >
                <option value="">{t('selectCourse')}</option>
                {mockCourses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.code}: {course.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                {t('date')} *
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={date}
                onChange={handleDateChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                required
              />
            </div>
          </div>
        </div>
        
        {courseId && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">{t('studentAttendance')}</h2>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-sm text-gray-600 mr-2">{t('markAllAs')}:</span>
                <button 
                  type="button"
                  onClick={() => handleSelectAll('PRESENT')}
                  className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                    ${selectAll === 'PRESENT' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                    hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
                >
                  {t('present')}
                </button>
                <button 
                  type="button"
                  onClick={() => handleSelectAll('ABSENT')}
                  className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                    ${selectAll === 'ABSENT' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}
                    hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500`}
                >
                  {t('absent')}
                </button>
                <button 
                  type="button"
                  onClick={() => handleSelectAll('LATE')}
                  className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                    ${selectAll === 'LATE' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}
                    hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500`}
                >
                  {t('late')}
                </button>
                <button 
                  type="button"
                  onClick={() => handleSelectAll('EXCUSED')}
                  className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                    ${selectAll === 'EXCUSED' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}
                    hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                >
                  {t('excused')}
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('student')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('status')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('notes')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {studentsAttendance.map((student, index) => (
                    <tr key={student.studentId}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-lg text-gray-600">{student.studentName.charAt(0)}</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{student.studentName}</div>
                            <div className="text-sm text-gray-500">ID: {student.studentId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button 
                            type="button"
                            onClick={() => handleStatusChange(index, 'PRESENT')}
                            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                              ${student.status === 'PRESENT' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                              hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
                          >
                            {t('present')}
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleStatusChange(index, 'ABSENT')}
                            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                              ${student.status === 'ABSENT' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}
                              hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500`}
                          >
                            {t('absent')}
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleStatusChange(index, 'LATE')}
                            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                              ${student.status === 'LATE' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}
                              hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500`}
                          >
                            {t('late')}
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleStatusChange(index, 'EXCUSED')}
                            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded 
                              ${student.status === 'EXCUSED' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}
                              hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                          >
                            {t('excused')}
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="text"
                          value={student.notes}
                          onChange={(e) => handleNotesChange(index, e.target.value)}
                          placeholder={t('optionalNotes')}
                          className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isBatchRecording}
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isBatchRecording || !courseId || studentsAttendance.length === 0}
          >
            {isBatchRecording ? (
              <span className="flex items-center">
                <Spinner size="sm" className="mr-2" />
                {t('saving')}
              </span>
            ) : (
              t('saveAttendance')
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecordAttendance; 