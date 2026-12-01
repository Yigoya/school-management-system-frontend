import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetStudentsQuery } from '../../services/api/studentApi';
import { Student, StudentQueryParams } from '../../services/api/studentApi';
import { 
  StudentIcon, 
  SecurityIcon, 
  FilterIcon, 
  SearchIcon, 
  ExportIcon,
  PrintIcon,
  AddIcon,
  EditIcon,
  DeleteIcon,
} from '../../components/ui/StudentIcons';

const StudentList = () => {
  const { t } = useTranslation();
  
  // State for filters and pagination
  const [filters, setFilters] = useState<StudentQueryParams>({
    page: 1,
    limit: 10,
  });
  
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  
  // Get students data from API
  const { 
    data: studentsData, 
    isLoading, 
    isError, 
    error, 
    refetch 
  } = useGetStudentsQuery(filters);
  
  // Handle search
  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchTerm !== filters.search) {
        setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
      }
    }, 500);
    
    return () => clearTimeout(handler);
  }, [searchTerm, filters.search]);
  
  // Handle filter changes
  const handleFilterChange = (name: string, value: any) => {
    setFilters(prev => ({ ...prev, [name]: value, page: 1 }));
  };
  
  // Reset filters
  const handleResetFilters = () => {
    setFilters({
      page: 1,
      limit: 10,
    });
    setSearchTerm('');
  };
  
  // Toggle student selection
  const toggleStudentSelection = (id: string) => {
    setSelectedStudents(prev => {
      if (prev.includes(id)) {
        return prev.filter(studentId => studentId !== id);
      } else {
        return [...prev, id];
      }
    });
  };
  
  // Toggle select all students
  const toggleSelectAll = () => {
    if (selectedStudents.length === (studentsData?.data.length || 0)) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(studentsData?.data.map(student => student.id) || []);
    }
  };
  
  // Security level badge color based on level
  const getSecurityLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-green-100 text-green-800';
      case 2: return 'bg-blue-100 text-blue-800';
      case 3: return 'bg-yellow-100 text-yellow-800';
      case 4: return 'bg-orange-100 text-orange-800';
      case 5: return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Pagination handlers
  const handleNextPage = () => {
    if (studentsData?.pagination && filters.page < studentsData.pagination.totalPages) {
      setFilters(prev => ({ ...prev, page: prev.page ? prev.page + 1 : 2 }));
    }
  };
  
  const handlePrevPage = () => {
    if (filters.page && filters.page > 1) {
      setFilters(prev => ({ ...prev, page: prev.page ? prev.page - 1 : 1 }));
    }
  };
  
  // Generate active status badge
  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">{t('active')}</span>
      : <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">{t('inactive')}</span>;
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 bg-gradient-to-r from-[#1a237e] to-[#283593] text-white">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center">
            <StudentIcon className="w-6 h-6 mr-2" />
            {t('studentManagement')}
          </h1>
          <Link 
            to="/students/create" 
            className="flex items-center bg-[#ffd700] text-[#1a237e] px-4 py-2 rounded-md font-medium hover:bg-yellow-300 transition-colors"
          >
            <AddIcon className="w-5 h-5 mr-1" />
            {t('addStudent')}
          </Link>
        </div>
      </div>
      
      {/* Search and filter bar */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                placeholder={t('searchStudents')}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1a237e]"
          >
            <FilterIcon className="w-4 h-4 mr-2" />
            {t('filters')}
          </button>
          
          {/* Bulk actions */}
          <div className="flex items-center gap-2">
            <button
              disabled={selectedStudents.length === 0}
              className={`inline-flex items-center px-3 py-2 border rounded-md text-sm font-medium ${
                selectedStudents.length > 0 
                  ? 'border-[#1a237e] text-[#1a237e] hover:bg-[#1a237e] hover:text-white' 
                  : 'border-gray-300 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ExportIcon className="w-4 h-4 mr-1" />
              {t('export')}
            </button>
            <button
              disabled={selectedStudents.length === 0}
              className={`inline-flex items-center px-3 py-2 border rounded-md text-sm font-medium ${
                selectedStudents.length > 0 
                  ? 'border-[#1a237e] text-[#1a237e] hover:bg-[#1a237e] hover:text-white' 
                  : 'border-gray-300 text-gray-400 cursor-not-allowed'
              }`}
            >
              <PrintIcon className="w-4 h-4 mr-1" />
              {t('printIDs')}
            </button>
          </div>
        </div>
        
        {/* Advanced filters */}
        {showFilters && (
          <div className="mt-4 border border-gray-200 rounded-md p-4 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Gender filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('gender')}
                </label>
                <select
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                  value={filters.gender || ''}
                  onChange={e => handleFilterChange('gender', e.target.value || undefined)}
                >
                  <option value="">{t('all')}</option>
                  <option value="MALE">{t('male')}</option>
                  <option value="FEMALE">{t('female')}</option>
                  <option value="OTHER">{t('other')}</option>
                </select>
              </div>
              
              {/* Crime type filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('crimeType')}
                </label>
                <select
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                  value={filters.crimeType || ''}
                  onChange={e => handleFilterChange('crimeType', e.target.value || undefined)}
                >
                  <option value="">{t('all')}</option>
                  <option value="MINOR">{t('minor')}</option>
                  <option value="MODERATE">{t('moderate')}</option>
                  <option value="SERIOUS">{t('serious')}</option>
                  <option value="SEVERE">{t('severe')}</option>
                </select>
              </div>
              
              {/* Security level filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('securityLevel')}
                </label>
                <select
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                  value={filters.securityLevel?.toString() || ''}
                  onChange={e => handleFilterChange('securityLevel', e.target.value ? parseInt(e.target.value) : undefined)}
                >
                  <option value="">{t('all')}</option>
                  <option value="1">1 - {t('minimum')}</option>
                  <option value="2">2 - {t('low')}</option>
                  <option value="3">3 - {t('medium')}</option>
                  <option value="4">4 - {t('high')}</option>
                  <option value="5">5 - {t('maximum')}</option>
                </select>
              </div>
              
              {/* Current semester filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('currentSemester')}
                </label>
                <select
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                  value={filters.currentSemester?.toString() || ''}
                  onChange={e => handleFilterChange('currentSemester', e.target.value ? parseInt(e.target.value) : undefined)}
                >
                  <option value="">{t('all')}</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                </select>
              </div>
              
              {/* Status filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('status')}
                </label>
                <select
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] sm:text-sm"
                  value={filters.isActive?.toString() || ''}
                  onChange={e => handleFilterChange('isActive', e.target.value === 'true' ? true : e.target.value === 'false' ? false : undefined)}
                >
                  <option value="">{t('all')}</option>
                  <option value="true">{t('active')}</option>
                  <option value="false">{t('inactive')}</option>
                </select>
              </div>
            </div>
            
            {/* Filter actions */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleResetFilters}
                className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                {t('resetFilters')}
              </button>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-[#1a237e] text-white rounded-md text-sm font-medium hover:bg-[#0d1860]"
              >
                {t('applyFilters')}
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Students table */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="flex justify-center items-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1a237e]"></div>
            <span className="ml-3 text-lg text-gray-700">{t('loading')}</span>
          </div>
        ) : isError ? (
          <div className="p-12 text-center">
            <p className="text-red-500 text-lg">{t('errorLoadingStudents')}</p>
            <button
              onClick={() => refetch()}
              className="mt-4 px-4 py-2 bg-[#1a237e] text-white rounded-md text-sm font-medium hover:bg-[#0d1860]"
            >
              {t('tryAgain')}
            </button>
          </div>
        ) : studentsData?.data.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-lg text-gray-500">{t('noStudentsFound')}</p>
            <p className="mt-1 text-sm text-gray-500">{t('tryChangingFilters')}</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-[#1a237e] focus:ring-[#1a237e] border-gray-300 rounded"
                      checked={selectedStudents.length === studentsData?.data.length && studentsData?.data.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('student')}
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('inmateID')}
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('securityLevel')}
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('enrollmentDate')}
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('currentSemester')}
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('status')}
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {studentsData?.data.map((student: Student) => (
                <tr 
                  key={student.id} 
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-[#1a237e] focus:ring-[#1a237e] border-gray-300 rounded"
                      checked={selectedStudents.includes(student.id)}
                      onChange={() => toggleStudentSelection(student.id)}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        {student.user.profile.photoUrl ? (
                          <img 
                            className="h-10 w-10 rounded-full object-cover border border-gray-200" 
                            src={student.user.profile.photoUrl} 
                            alt={`${student.user.profile.firstName} ${student.user.profile.lastName}`} 
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-[#1a237e] flex items-center justify-center text-white font-medium">
                            {student.user.profile.firstName.charAt(0)}
                            {student.user.profile.lastName.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          <Link to={`/students/${student.id}`} className="hover:text-[#1a237e]">
                            {student.user.profile.firstName} {student.user.profile.lastName}
                          </Link>
                        </div>
                        <div className="text-sm text-gray-500">{student.user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.inmateInfo.inmateId}</div>
                    <div className="text-sm text-gray-500">{t('registrationID')}: {student.registrationId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSecurityLevelColor(student.inmateInfo.securityLevel)}`}>
                      <SecurityIcon className="w-3 h-3 mr-1" />
                      {t('level')} {student.inmateInfo.securityLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(student.enrollmentDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {student.currentSemester}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(student.user.isActive)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <Link 
                        to={`/students/${student.id}/edit`}
                        className="text-[#1a237e] hover:text-[#0d1860]"
                        title={t('edit')}
                      >
                        <EditIcon className="w-5 h-5" />
                      </Link>
                      <button
                        className="text-red-600 hover:text-red-900"
                        title={t('delete')}
                      >
                        <DeleteIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      
      {/* Pagination */}
      {studentsData?.pagination && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              {t('showing')} <span className="font-medium">{((filters.page || 1) - 1) * (filters.limit || 10) + 1}</span> {t('to')}{' '}
              <span className="font-medium">
                {Math.min((filters.page || 1) * (filters.limit || 10), studentsData.pagination.total)}
              </span>{' '}
              {t('of')} <span className="font-medium">{studentsData.pagination.total}</span> {t('results')}
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handlePrevPage}
                disabled={filters.page === 1}
                className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                  filters.page === 1 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {t('previous')}
              </button>
              <button
                onClick={handleNextPage}
                disabled={filters.page === studentsData.pagination.totalPages}
                className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                  filters.page === studentsData.pagination.totalPages 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {t('next')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList; 