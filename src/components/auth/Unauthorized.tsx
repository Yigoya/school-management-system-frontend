import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ExclamationTriangleIcon } from '../ui/Icons';

const Unauthorized = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="max-w-md w-full mx-auto p-8 bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-center text-red-500 mb-6">
          <ExclamationTriangleIcon className="w-16 h-16" />
        </div>
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          {t('unauthorized')}
        </h1>
        
        <p className="text-gray-600 text-center mb-8">
          You do not have the necessary permissions to access this resource.
        </p>
        
        <div className="flex justify-center space-x-4">
          <Link
            to="/dashboard"
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
          >
            {t('dashboard')}
          </Link>
          
          <Link
            to="/login"
            className="px-4 py-2 bg-[#1a237e] text-white rounded-md hover:bg-[#0d1860] transition-colors"
          >
            {t('login')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized; 