import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseByIdQuery } from '../../../services/api/courseApi';
import { CourseMaterial, CourseMaterialType } from '../../../types/course';
import { Language } from '../../../types/auth';
import { SecurityClearance } from '../../../types/teacher';
import { MaterialUploadForm } from '../components/MaterialUploadForm';

// Mock data for course materials
const MOCK_MATERIALS: CourseMaterial[] = [
  {
    id: '1',
    title: 'Course Syllabus',
    type: CourseMaterialType.DOCUMENT,
    fileUrl: '/mock/syllabus.pdf',
    securityLevel: SecurityClearance.LOW,
    language: Language.ENGLISH,
    createdAt: '2023-01-15T12:00:00Z',
    updatedAt: '2023-01-15T12:00:00Z',
  },
  {
    id: '2',
    title: 'Textbook Access',
    type: CourseMaterialType.LINK,
    fileUrl: 'https://example.com/textbook',
    securityLevel: SecurityClearance.LOW,
    language: Language.ENGLISH,
    createdAt: '2023-01-16T12:00:00Z',
    updatedAt: '2023-01-16T12:00:00Z',
  },
  {
    id: '3',
    title: 'Week 1 - Introduction',
    type: CourseMaterialType.TEXT,
    content: 'This is the introduction to the course. We will cover the basic concepts and establish the foundation for future lessons.',
    securityLevel: SecurityClearance.MEDIUM,
    language: Language.ENGLISH,
    createdAt: '2023-01-17T12:00:00Z',
    updatedAt: '2023-01-17T12:00:00Z',
  },
];

const CourseMaterialsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [materials, setMaterials] = useState<CourseMaterial[]>(MOCK_MATERIALS);
  const [isAddingMaterial, setIsAddingMaterial] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<CourseMaterial | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // Fetch course details
  const { data: courseData, isLoading: isLoadingCourse, error: fetchError } = useGetCourseByIdQuery(id as string);
  
  const handleBack = () => {
    navigate(`/courses/${id}`);
  };
  
  const handleAddMaterial = () => {
    setIsAddingMaterial(true);
    setEditingMaterial(null);
  };
  
  const handleEditMaterial = (material: CourseMaterial) => {
    setEditingMaterial(material);
    setIsAddingMaterial(true);
  };
  
  const handleCancelAdd = () => {
    setIsAddingMaterial(false);
    setEditingMaterial(null);
  };
  
  const handleSuccess = () => {
    setIsAddingMaterial(false);
    setEditingMaterial(null);
    setSuccessMessage(editingMaterial 
      ? t('course.materialUpdatedSuccess') 
      : t('course.materialAddedSuccess')
    );
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
    
    // In a real app, you would re-fetch the materials list
    // For now, we'll simulate adding a new material
    if (!editingMaterial) {
      const newMaterial: CourseMaterial = {
        id: `temp-${Date.now()}`,
        title: 'New Material',
        type: CourseMaterialType.DOCUMENT,
        fileUrl: '/mock/new-material.pdf',
        securityLevel: SecurityClearance.LOW,
        language: Language.ENGLISH,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setMaterials([...materials, newMaterial]);
    }
  };
  
  const handleDeleteMaterial = async (materialId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setMaterials(materials.filter(material => material.id !== materialId));
      
      setSuccessMessage(t('course.materialDeletedSuccess'));
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error deleting material:', error);
    }
  };
  
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  
  // Filter materials based on search term
  const filteredMaterials = materials.filter(
    material => 
      material.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Get material type icon
  const getMaterialTypeIcon = (type: CourseMaterialType) => {
    switch (type) {
      case CourseMaterialType.DOCUMENT:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
      case CourseMaterialType.VIDEO:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case CourseMaterialType.AUDIO:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.06-7.072M6.343 6.343a9 9 0 00-.398 12.728" />
          </svg>
        );
      case CourseMaterialType.LINK:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.172 13.828a4 4 0 015.656 0l4 4a4 4 0 01-5.656 5.656l-1.102-1.101" />
          </svg>
        );
      case CourseMaterialType.TEXT:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        );
      default:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
    }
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
        <h1 className="text-2xl font-bold text-gray-900">{t('course.courseMaterials')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{course.name[Language.ENGLISH]}</h2>
            <p className="text-gray-500">{course.code} • {t('course.level')} {course.level}</p>
          </div>
          
          <button
            onClick={handleAddMaterial}
            className="mt-3 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isAddingMaterial}
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {t('course.addMaterial')}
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
        
        {/* Material Upload Form */}
        {isAddingMaterial && (
          <div className="mb-6 border border-gray-200 rounded-md p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {editingMaterial ? t('course.editMaterial') : t('course.addMaterial')}
            </h3>
            
            <MaterialUploadForm
              courseId={id as string}
              material={editingMaterial}
              onSuccess={handleSuccess}
              onCancel={handleCancelAdd}
            />
          </div>
        )}
        
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder={t('course.searchMaterials')}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 pl-10"
              value={searchTerm}
              onChange={handleSearch}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Materials List */}
        {filteredMaterials.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-md p-8 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">{t('course.noMaterials')}</h3>
            <p className="mt-1 text-sm text-gray-500">{t('course.noMaterialsDesc')}</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleAddMaterial}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('course.createMaterial')}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMaterials.map((material) => (
              <div key={material.id} className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between">
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full ${
                      material.securityLevel === SecurityClearance.HIGH 
                        ? 'bg-red-100 text-red-600' 
                        : material.securityLevel === SecurityClearance.MEDIUM
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-green-100 text-green-600'
                    }`}>
                      {getMaterialTypeIcon(material.type)}
                    </div>
                    
                    <div className="ml-4">
                      <h4 className="text-lg font-medium text-gray-900">{material.title}</h4>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          material.securityLevel === SecurityClearance.HIGH 
                            ? 'bg-red-100 text-red-800' 
                            : material.securityLevel === SecurityClearance.MEDIUM
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {t(`security.${material.securityLevel.toLowerCase()}`)}
                        </span>
                        
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {
                            material.language === Language.ENGLISH
                              ? t('language.english')
                              : material.language === Language.AMHARIC
                              ? t('language.amharic')
                              : t('language.afanOromo')
                          }
                        </span>
                        
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {
                            material.type === CourseMaterialType.DOCUMENT
                              ? t('course.document')
                              : material.type === CourseMaterialType.VIDEO
                              ? t('course.video')
                              : material.type === CourseMaterialType.AUDIO
                              ? t('course.audio')
                              : material.type === CourseMaterialType.LINK
                              ? t('course.link')
                              : t('course.text')
                          }
                        </span>
                      </div>
                      
                      {material.type === CourseMaterialType.TEXT && material.content && (
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                          {material.content}
                        </p>
                      )}
                      
                      <div className="mt-2 text-xs text-gray-500">
                        {t('course.uploadedOn')}: {new Date(material.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    {material.type === CourseMaterialType.LINK && material.fileUrl && (
                      <a
                        href={material.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-primary-700 bg-primary-50 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        {t('course.openLink')}
                      </a>
                    )}
                    
                    {(material.type === CourseMaterialType.DOCUMENT || 
                      material.type === CourseMaterialType.VIDEO || 
                      material.type === CourseMaterialType.AUDIO) && 
                      material.fileUrl && (
                      <a
                        href={material.fileUrl}
                        download
                        className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-primary-700 bg-primary-50 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        {t('course.download')}
                      </a>
                    )}
                    
                    <button
                      onClick={() => handleEditMaterial(material)}
                      className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                      <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      {t('common.edit')}
                    </button>
                    
                    <button
                      onClick={() => handleDeleteMaterial(material.id)}
                      className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      {t('common.delete')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseMaterialsPage; 