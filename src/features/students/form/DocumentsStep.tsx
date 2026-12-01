import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { PhotoIcon, DocumentIcon } from '../../../components/ui/StudentIcons';

interface DocumentsStepProps {
  photoPreview: string | null;
  onPhotoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDocumentChange: (docName: string, file: File) => void;
}

const DocumentsStep: React.FC<DocumentsStepProps> = ({ 
  photoPreview, 
  onPhotoChange,
  onDocumentChange
}) => {
  const { t } = useTranslation();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  // Handle document upload
  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>, docName: string) => {
    if (e.target.files && e.target.files[0]) {
      onDocumentChange(docName, e.target.files[0]);
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('documents')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('documentsDescription')}
        </p>
      </div>
      
      <div className="space-y-8">
        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            {t('photo')}
          </label>
          <div className="mt-1 flex items-center">
            {photoPreview ? (
              <div className="relative">
                <img 
                  src={photoPreview} 
                  alt="Student preview" 
                  className="h-32 w-32 object-cover rounded-md"
                />
                <button
                  type="button"
                  className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-100 rounded-full p-1 text-red-600 hover:bg-red-200"
                  onClick={() => {
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                    // Reset the photo - in a real app would call a setter function
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="h-32 w-32 flex items-center justify-center bg-gray-100 border-2 border-gray-300 border-dashed rounded-md">
                <PhotoIcon className="h-10 w-10 text-gray-400" />
              </div>
            )}
            <div className="ml-5">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="sr-only"
                onChange={onPhotoChange}
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="cursor-pointer py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
              >
                {photoPreview ? t('changePhoto') : t('uploadPhoto')}
              </label>
              <p className="mt-2 text-xs text-gray-500">
                {t('photoRequirements')}
              </p>
            </div>
          </div>
        </div>
        
        {/* Document Uploads */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">
            {t('additionalDocuments')}
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* ID Document */}
            <div className="border border-gray-200 rounded-md p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <DocumentIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{t('identificationDocument')}</span>
                </div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="hidden"
                  id="id-doc"
                  onChange={(e) => handleDocumentUpload(e, 'identification')}
                />
                <label
                  htmlFor="id-doc"
                  className="cursor-pointer inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
                >
                  {t('upload')}
                </label>
              </div>
              <p className="text-xs text-gray-500">
                {t('idDocumentDescription')}
              </p>
            </div>
            
            {/* Medical Document */}
            <div className="border border-gray-200 rounded-md p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <DocumentIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{t('medicalDocument')}</span>
                </div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="hidden"
                  id="medical-doc"
                  onChange={(e) => handleDocumentUpload(e, 'medical')}
                />
                <label
                  htmlFor="medical-doc"
                  className="cursor-pointer inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
                >
                  {t('upload')}
                </label>
              </div>
              <p className="text-xs text-gray-500">
                {t('medicalDocumentDescription')}
              </p>
            </div>
            
            {/* Previous Education */}
            <div className="border border-gray-200 rounded-md p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <DocumentIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{t('educationDocument')}</span>
                </div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="hidden"
                  id="education-doc"
                  onChange={(e) => handleDocumentUpload(e, 'education')}
                />
                <label
                  htmlFor="education-doc"
                  className="cursor-pointer inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
                >
                  {t('upload')}
                </label>
              </div>
              <p className="text-xs text-gray-500">
                {t('educationDocumentDescription')}
              </p>
            </div>
          </div>
          
          <p className="mt-4 text-xs text-gray-500">
            {t('documentsNote')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DocumentsStep; 