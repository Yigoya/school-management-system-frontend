import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { Document, UserRole } from '../../../types/document';
import { Language } from '../../../types/auth';
import { DocumentIcon, DownloadIcon, PDFIcon, ImageIcon, DocIcon, TagIcon } from './DocumentIcons';
import { getDocumentDownloadUrl } from '../../../services/api/documentApi';

interface DocumentListItemProps {
  document: Document;
  onDelete?: (id: string) => void;
}

const DocumentListItem: React.FC<DocumentListItemProps> = ({ document, onDelete }) => {
  const { t } = useTranslation();

  // Format file size in kb/mb
  const formatFileSize = (sizeInBytes: number) => {
    if (sizeInBytes < 1024) {
      return `${sizeInBytes} B`;
    } else if (sizeInBytes < 1024 * 1024) {
      return `${Math.round(sizeInBytes / 1024)} KB`;
    } else {
      return `${Math.round(sizeInBytes / (1024 * 1024) * 10) / 10} MB`;
    }
  };

  // Get file type icon
  const getFileTypeIcon = () => {
    const fileType = document.fileType.toLowerCase();
    
    if (fileType.includes('pdf')) {
      return <PDFIcon className="w-5 h-5" />;
    } else if (fileType.includes('image') || fileType.includes('jpg') || fileType.includes('png') || fileType.includes('jpeg')) {
      return <ImageIcon className="w-5 h-5" />;
    } else if (fileType.includes('word') || fileType.includes('doc')) {
      return <DocIcon className="w-5 h-5" />;
    } else {
      return <DocumentIcon className="w-5 h-5" />;
    }
  };

  // Get date format
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'PPp');
  };

  // Handle download click
  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(getDocumentDownloadUrl(document.id), '_blank');
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <div className="sm:mr-4 flex-shrink-0 mb-3 sm:mb-0">
          <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-lg">
            {getFileTypeIcon()}
          </div>
        </div>
        
        <div className="flex-grow">
          <Link to={`/documents/${document.id}`} className="hover:text-primary-600">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{document.title}</h3>
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-600 mb-2">
            {document.uploader && (
              <span className="flex items-center mr-4 mb-1 sm:mb-0">
                {t('uploadedBy')}: {document.uploader.user.profile.firstName} {document.uploader.user.profile.lastName} 
                ({t(document.uploader.role.toLowerCase() as keyof typeof UserRole)})
              </span>
            )}
            
            <span className="flex items-center mr-4 mb-1 sm:mb-0">
              {formatDate(document.createdAt)}
            </span>
            
            <span className="flex items-center">
              {formatFileSize(document.fileSize)}
            </span>
          </div>
          
          {document.description && (
            <p className="text-sm text-gray-500 mb-2 line-clamp-2">{document.description}</p>
          )}
          
          {/* Display course and tags */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {document.course && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {document.course.name[Language.ENGLISH]}
              </span>
            )}
            
            {document.tags && document.tags.length > 0 && document.tags.map((tag, index) => (
              <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                <TagIcon className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
            
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              document.isPublic ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {document.isPublic ? t('public') : t('private')}
            </span>
          </div>
        </div>
        
        <div className="flex items-center mt-3 sm:mt-0">
          <button
            onClick={handleDownload}
            className="text-gray-500 hover:text-gray-700 mr-3"
            title={t('download')}
          >
            <DownloadIcon className="w-5 h-5" />
          </button>
          
          {onDelete && (
            <button
              onClick={() => onDelete(document.id)}
              className="text-red-500 hover:text-red-700"
              title={t('delete')}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentListItem; 