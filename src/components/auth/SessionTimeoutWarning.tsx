import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface SessionTimeoutWarningProps {
  message: string;
  timeLeft: number;
  onExtend: () => void;
}

const SessionTimeoutWarning = ({ 
  message, 
  timeLeft: initialTimeLeft, 
  onExtend 
}: SessionTimeoutWarningProps) => {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState<number>(initialTimeLeft);
  
  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4 md:mx-auto">
        <div className="flex items-center justify-center text-yellow-500 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h3 className="text-xl font-semibold text-center text-gray-800 mb-2">
          {t('sessionTimeout')}
        </h3>
        
        <p className="text-gray-600 text-center mb-4">
          {message}
        </p>
        
        <div className="text-2xl font-bold text-center text-primary-600 mb-4">
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
        
        <div className="flex justify-center mt-4">
          <button
            onClick={onExtend}
            className="btn btn-primary px-6 py-2"
          >
            {t('extendSession')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionTimeoutWarning; 