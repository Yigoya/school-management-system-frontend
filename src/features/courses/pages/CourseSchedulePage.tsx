import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseByIdQuery } from '../../../services/api/courseApi';
import { Language } from '../../../types/auth';
import { CourseScheduleSlot } from '../../../types/course';

// Mock data for course schedule
const MOCK_SCHEDULE: CourseScheduleSlot[] = [
  { id: '1', day: 'MONDAY', startTime: '09:00', endTime: '10:30', location: 'Room 101', facilityId: 'facility1' },
  { id: '2', day: 'WEDNESDAY', startTime: '09:00', endTime: '10:30', location: 'Room 101', facilityId: 'facility1' },
  { id: '3', day: 'FRIDAY', startTime: '13:00', endTime: '14:30', location: 'Lab 203', facilityId: 'facility2' },
];

// Mock data for facilities
const MOCK_FACILITIES = [
  { id: 'facility1', name: 'Room 101', type: 'CLASSROOM' },
  { id: 'facility2', name: 'Lab 203', type: 'LABORATORY' },
  { id: 'facility3', name: 'Room 105', type: 'CLASSROOM' },
  { id: 'facility4', name: 'Conference Hall', type: 'AUDITORIUM' },
];

const DAYS_OF_WEEK = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

const CourseSchedulePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [schedule, setSchedule] = useState<CourseScheduleSlot[]>(MOCK_SCHEDULE);
  const [isAddingSlot, setIsAddingSlot] = useState(false);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // New slot form state
  const [newSlot, setNewSlot] = useState<Omit<CourseScheduleSlot, 'id'>>({
    day: 'MONDAY',
    startTime: '09:00',
    endTime: '10:30',
    location: '',
    facilityId: '',
  });
  
  // Fetch course details
  const { data: courseData, isLoading: isLoadingCourse, error: fetchError } = useGetCourseByIdQuery(id as string);
  
  const handleBack = () => {
    navigate(`/courses/${id}`);
  };
  
  const handleAddSlot = () => {
    setIsAddingSlot(true);
    setEditingSlotId(null);
    setNewSlot({
      day: 'MONDAY',
      startTime: '09:00',
      endTime: '10:30',
      location: '',
      facilityId: '',
    });
  };
  
  const handleEditSlot = (slot: CourseScheduleSlot) => {
    setIsAddingSlot(true);
    setEditingSlotId(slot.id);
    setNewSlot({
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime,
      location: slot.location,
      facilityId: slot.facilityId,
    });
  };
  
  const handleCancelAdd = () => {
    setIsAddingSlot(false);
    setEditingSlotId(null);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'facilityId') {
      const facility = MOCK_FACILITIES.find(f => f.id === value);
      setNewSlot({
        ...newSlot,
        facilityId: value,
        location: facility ? facility.name : '',
      });
    } else {
      setNewSlot({
        ...newSlot,
        [name]: value,
      });
    }
  };
  
  const validateSlot = () => {
    if (!newSlot.day || !newSlot.startTime || !newSlot.endTime || !newSlot.facilityId) {
      return false;
    }
    
    // Check if start time is before end time
    const startMinutes = convertTimeToMinutes(newSlot.startTime);
    const endMinutes = convertTimeToMinutes(newSlot.endTime);
    
    if (startMinutes >= endMinutes) {
      return false;
    }
    
    return true;
  };
  
  const convertTimeToMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };
  
  const handleSubmitSlot = async () => {
    if (!validateSlot()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingSlotId) {
        // Update existing slot
        setSchedule(schedule.map(slot => 
          slot.id === editingSlotId ? { ...newSlot, id: editingSlotId } : slot
        ));
        setSuccessMessage(t('course.scheduleSlotUpdated'));
      } else {
        // Add new slot
        const newId = `temp-${Date.now()}`;
        setSchedule([...schedule, { ...newSlot, id: newId }]);
        setSuccessMessage(t('course.scheduleSlotAdded'));
      }
      
      setIsAddingSlot(false);
      setEditingSlotId(null);
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error saving schedule slot:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDeleteSlot = async (slotId: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setSchedule(schedule.filter(slot => slot.id !== slotId));
      setSuccessMessage(t('course.scheduleSlotDeleted'));
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error deleting schedule slot:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Format time for display
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };
  
  // Show loading state
  if (isLoadingCourse) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
        <p className="mt-2 text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }
  
  // Show error state
  if (fetchError || !courseData?.data) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('course.courseNotFound')}</h3>
          <p className="mt-1 text-gray-600">{t('course.courseNotFoundDesc')}</p>
          <div className="mt-6">
            <button
              onClick={() => navigate('/courses')}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('course.backToCourses')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  const course = courseData.data;
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={handleBack}
          className="mr-4 text-gray-500 hover:text-gray-700"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{t('course.courseSchedule')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{course.name[Language.ENGLISH]}</h2>
            <p className="text-gray-500">{course.code} • {t('course.level')} {course.level}</p>
          </div>
          
          <button
            onClick={handleAddSlot}
            className="mt-3 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isAddingSlot}
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {t('course.addScheduleSlot')}
          </button>
        </div>
        
        {/* Success message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{successMessage}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Add/Edit Schedule Slot Form */}
        {isAddingSlot && (
          <div className="mb-6 border border-gray-200 rounded-md p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {editingSlotId ? t('course.editScheduleSlot') : t('course.addScheduleSlot')}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Day of Week */}
              <div>
                <label htmlFor="day" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('course.day')} *
                </label>
                <select
                  id="day"
                  name="day"
                  value={newSlot.day}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                >
                  {DAYS_OF_WEEK.map((day) => (
                    <option key={day} value={day}>
                      {t(`course.${day.toLowerCase()}`)}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Start Time */}
              <div>
                <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('course.startTime')} *
                </label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={newSlot.startTime}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                />
              </div>
              
              {/* End Time */}
              <div>
                <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('course.endTime')} *
                </label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={newSlot.endTime}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                />
              </div>
              
              {/* Facility */}
              <div className="md:col-span-2 lg:col-span-3">
                <label htmlFor="facilityId" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('course.facility')} *
                </label>
                <select
                  id="facilityId"
                  name="facilityId"
                  value={newSlot.facilityId}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                >
                  <option value="">{t('course.selectFacility')}</option>
                  {MOCK_FACILITIES.map((facility) => (
                    <option key={facility.id} value={facility.id}>
                      {facility.name} ({t(`course.${facility.type.toLowerCase()}`)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end space-x-3">
              <button
                type="button"
                onClick={handleCancelAdd}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                disabled={isLoading}
              >
                {t('common.cancel')}
              </button>
              
              <button
                type="button"
                onClick={handleSubmitSlot}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
                disabled={isLoading || !validateSlot()}
              >
                {isLoading && (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {editingSlotId ? t('course.updateSchedule') : t('course.addSchedule')}
              </button>
            </div>
          </div>
        )}
        
        {/* Schedule List */}
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('course.currentSchedule')}</h3>
        
        {schedule.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-md p-8 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">{t('course.noSchedule')}</h3>
            <p className="mt-1 text-sm text-gray-500">{t('course.noScheduleDesc')}</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleAddSlot}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('course.createSchedule')}
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden shadow-sm border border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('course.day')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('course.time')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('course.location')}
                  </th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">{t('common.actions')}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {schedule
                  .sort((a, b) => {
                    // Sort by day of week then start time
                    const dayDiff = DAYS_OF_WEEK.indexOf(a.day) - DAYS_OF_WEEK.indexOf(b.day);
                    if (dayDiff !== 0) return dayDiff;
                    return convertTimeToMinutes(a.startTime) - convertTimeToMinutes(b.startTime);
                  })
                  .map((slot) => (
                    <tr key={slot.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {t(`course.${slot.day.toLowerCase()}`)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {slot.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleEditSlot(slot)}
                          className="text-primary-600 hover:text-primary-900 mr-3"
                          disabled={isLoading || isAddingSlot}
                        >
                          {t('common.edit')}
                        </button>
                        <button
                          onClick={() => handleDeleteSlot(slot.id)}
                          className="text-red-600 hover:text-red-900"
                          disabled={isLoading}
                        >
                          {t('common.delete')}
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseSchedulePage; 