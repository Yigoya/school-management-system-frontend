import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import GradeForm from './components/GradeForm';

const GradeCreate = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const handleSuccess = () => {
    navigate('/grades', { 
      state: { 
        success: true, 
        message: t('gradeCreatedSuccessfully') 
      } 
    });
  };
  
  const handleCancel = () => {
    navigate('/grades');
  };
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={handleCancel}
          className="mr-4 text-gray-500 hover:text-gray-700"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{t('createGrade')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6">
        <GradeForm 
          onSuccess={handleSuccess} 
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default GradeCreate; 