import {
  Document,
  getRandomId,
  getRandomItem,
  getRandomItems,
  getRandomNumber,
  getRandomDate,
  getRandomBoolean,
  documentTypes,
  getRandomEthiopianPerson
} from './mockData';
import { UserRole } from '../types/auth';

// Generate file size in KB
const generateFileSize = (): number => {
  // Documents: 100KB - 5MB
  return getRandomNumber(100, 5000);
};

// Generate file URL
const generateFileURL = (type: string, id: string): string => {
  const fileExtensions: Record<string, string> = {
    'Student ID Card': 'pdf',
    'Course Registration Form': 'pdf',
    'Transcript': 'pdf',
    'Certificate': 'pdf',
    'Diploma': 'pdf',
    'Recommendation Letter': 'docx',
    'Application Form': 'pdf',
    'Medical Report': 'pdf',
    'Scholarship Document': 'pdf',
    'Exam Registration': 'pdf',
    'Report Card': 'pdf',
    'Attendance Sheet': 'xlsx',
    'Parent Consent Form': 'pdf',
    'Student Agreement': 'pdf',
    'Transfer Certificate': 'pdf',
    'Achievement Certificate': 'pdf',
    'Academic Calendar': 'pdf',
    'Course Syllabus': 'pdf',
    'Student Handbook': 'pdf',
    'Disciplinary Record': 'pdf'
  };
  
  const extension = fileExtensions[type] || 'pdf';
  return `https://example.com/documents/${id}.${extension}`;
};

// Generate document tags
const generateDocumentTags = (type: string): string[] => {
  const commonTags = ['document', 'school', 'education', 'ethiopia'];
  
  const tagsByType: Record<string, string[]> = {
    'Student ID Card': ['identification', 'id', 'student'],
    'Course Registration Form': ['registration', 'enrollment', 'course'],
    'Transcript': ['academic', 'grades', 'performance'],
    'Certificate': ['achievement', 'completion', 'award'],
    'Diploma': ['graduation', 'qualification', 'degree'],
    'Recommendation Letter': ['reference', 'recommendation', 'endorsement'],
    'Application Form': ['application', 'admission', 'enrollment'],
    'Medical Report': ['health', 'medical', 'report'],
    'Scholarship Document': ['scholarship', 'financial', 'aid'],
    'Exam Registration': ['exam', 'assessment', 'registration'],
    'Report Card': ['report', 'grades', 'assessment'],
    'Attendance Sheet': ['attendance', 'presence', 'record'],
    'Parent Consent Form': ['parental', 'consent', 'permission'],
    'Student Agreement': ['agreement', 'contract', 'terms'],
    'Transfer Certificate': ['transfer', 'migration', 'relocation'],
    'Achievement Certificate': ['achievement', 'award', 'recognition'],
    'Academic Calendar': ['calendar', 'schedule', 'academic year'],
    'Course Syllabus': ['syllabus', 'curriculum', 'course outline'],
    'Student Handbook': ['handbook', 'guide', 'rules'],
    'Disciplinary Record': ['discipline', 'behavior', 'conduct']
  };
  
  const specificTags = tagsByType[type] || [];
  
  return [...commonTags, ...specificTags];
};

// Generate document with Ethiopian context
export const generateDocuments = (count: number = 30): Document[] => {
  return Array.from({ length: count }, (_, index) => {
    const type = getRandomItem(documentTypes);
    const person = getRandomEthiopianPerson();
    const role = getRandomItem([UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.STAFF]);
    
    // Generate title based on type
    const generateTitle = (): string => {
      const ethiopianSchools = [
        'Addis Ababa University',
        'Bahir Dar University',
        'Jimma University',
        'Mekelle University',
        'Hawassa University',
        'Adama Science and Technology University',
        'Ethiopian Civil Service University',
        'Addis Ababa Science and Technology University',
        'Bole Secondary School',
        'Lideta Catholic Cathedral School',
        'Nativity Girls School',
        'Nazareth School',
        'Saint Joseph School',
        'Sanford School',
        'School of Tomorrow',
        'International Community School'
      ];
      
      const ethiopianTerms = [
        'Ethiopian',
        'Amharic',
        'Oromia',
        'Tigray',
        'SNNPR',
        'Sidama',
        'Federal',
        'National'
      ];
      
      const school = getRandomItem(ethiopianSchools);
      const term = getRandomItem(ethiopianTerms);
      
      switch (type) {
        case 'Student ID Card':
          return `${school} Student ID Card`;
        case 'Course Registration Form':
          return `${school} Course Registration Form - ${new Date().getFullYear()}`;
        case 'Transcript':
          return `Academic Transcript - ${person.firstName} ${person.lastName}`;
        case 'Certificate':
          return `Certificate of Achievement - ${person.firstName} ${person.lastName}`;
        case 'Diploma':
          return `${school} Diploma`;
        case 'Recommendation Letter':
          return `Recommendation Letter for ${person.firstName} ${person.lastName}`;
        case 'Application Form':
          return `${school} Application Form`;
        case 'Medical Report':
          return `Medical Fitness Report - ${person.firstName} ${person.lastName}`;
        case 'Scholarship Document':
          return `${term} Scholarship Application`;
        case 'Exam Registration':
          return `${term} Examination Registration Form`;
        case 'Report Card':
          return `Academic Report Card - ${person.firstName} ${person.lastName}`;
        case 'Attendance Sheet':
          return `${school} Attendance Sheet - ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
        case 'Parent Consent Form':
          return `Parent/Guardian Consent Form - School Trip`;
        case 'Student Agreement':
          return `${school} Student Code of Conduct Agreement`;
        case 'Transfer Certificate':
          return `Transfer Certificate - ${person.firstName} ${person.lastName}`;
        case 'Achievement Certificate':
          return `Certificate of Excellence - ${person.firstName} ${person.lastName}`;
        case 'Academic Calendar':
          return `${school} Academic Calendar ${new Date().getFullYear()}/${new Date().getFullYear() + 1}`;
        case 'Course Syllabus':
          return `${getRandomItem(['Mathematics', 'Amharic', 'English', 'Science', 'History', 'Geography', 'Civics'])} Course Syllabus`;
        case 'Student Handbook':
          return `${school} Student Handbook`;
        case 'Disciplinary Record':
          return `Disciplinary Record - ${person.firstName} ${person.lastName}`;
        default:
          return `${type} - ${person.firstName} ${person.lastName}`;
      }
    };
    
    const title = generateTitle();
    const documentId = getRandomId();
    
    // Generate random upload date (within the last year)
    const now = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(now.getFullYear() - 1);
    
    const uploadDate = getRandomDate(oneYearAgo, now);
    
    // Some documents might have expiry dates
    const hasExpiry = ['Student ID Card', 'Certificate', 'Scholarship Document', 'Medical Report'].includes(type);
    let expiryDate;
    
    if (hasExpiry) {
      expiryDate = new Date(uploadDate);
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    }
    
    // Generate access level based on document type
    const generateAccessLevel = (): 'public' | 'restricted' | 'private' => {
      const publicDocs = ['Academic Calendar', 'Course Syllabus', 'Student Handbook'];
      const restrictedDocs = ['Attendance Sheet', 'Report Card', 'Course Registration Form', 'Transfer Certificate'];
      
      if (publicDocs.includes(type)) return 'public';
      if (restrictedDocs.includes(type)) return 'restricted';
      return 'private';
    };
    
    return {
      id: documentId,
      title,
      type,
      description: `This is a ${type.toLowerCase()} document related to the Ethiopian education system.`,
      fileUrl: generateFileURL(type, documentId),
      uploadDate,
      expiryDate,
      size: generateFileSize(),
      owner: {
        id: getRandomId(),
        name: `${person.firstName} ${person.lastName}`,
        role
      },
      accessLevel: generateAccessLevel(),
      tags: generateDocumentTags(type)
    };
  });
};

// Mock API functions
export const mockFetchDocuments = (
  params: {
    type?: string;
    ownerId?: string;
    searchTerm?: string;
    accessLevel?: 'public' | 'restricted' | 'private';
  } = {}
): Promise<{ documents: Document[]; pagination: { total: number } }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let documents = generateDocuments(40);
      
      // Filter by type if provided
      if (params.type) {
        documents = documents.filter(doc => doc.type === params.type);
      }
      
      // Filter by ownerId if provided
      if (params.ownerId) {
        documents = documents.filter(doc => doc.owner.id === params.ownerId);
      }
      
      // Filter by accessLevel if provided
      if (params.accessLevel) {
        documents = documents.filter(doc => doc.accessLevel === params.accessLevel);
      }
      
      // Filter by searchTerm if provided
      if (params.searchTerm) {
        const term = params.searchTerm.toLowerCase();
        documents = documents.filter(doc => 
          doc.title.toLowerCase().includes(term) || 
          (doc.description && doc.description.toLowerCase().includes(term)) ||
          doc.tags.some(tag => tag.toLowerCase().includes(term))
        );
      }
      
      // Sort documents by upload date (newest first)
      documents.sort((a, b) => b.uploadDate.getTime() - a.uploadDate.getTime());
      
      resolve({
        documents,
        pagination: {
          total: documents.length
        }
      });
    }, 800);
  });
};

export const mockFetchDocumentById = (id: string): Promise<Document | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const documents = generateDocuments(40);
      const document = documents.find(d => d.id === id);
      
      resolve(document || null);
    }, 500);
  });
};

export const mockUploadDocument = (documentData: Partial<Document>): Promise<Document> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const type = documentData.type || getRandomItem(documentTypes);
      const documentId = getRandomId();
      
      const newDocument: Document = {
        id: documentId,
        title: documentData.title || `New ${type}`,
        type,
        description: documentData.description || `This is a ${type.toLowerCase()} document.`,
        fileUrl: documentData.fileUrl || generateFileURL(type, documentId),
        uploadDate: new Date(),
        expiryDate: documentData.expiryDate,
        size: documentData.size || generateFileSize(),
        owner: documentData.owner || {
          id: getRandomId(),
          name: 'Current User',
          role: UserRole.ADMIN
        },
        accessLevel: documentData.accessLevel || 'private',
        tags: documentData.tags || generateDocumentTags(type)
      };
      
      resolve(newDocument);
    }, 1200);
  });
};

export const mockUpdateDocument = (
  id: string,
  documentData: Partial<Document>
): Promise<Document> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingDocument = await mockFetchDocumentById(id);
      
      if (!existingDocument) {
        throw new Error('Document not found');
      }
      
      const updatedDocument: Document = {
        ...existingDocument,
        ...documentData,
        id // Ensure ID doesn't change
      };
      
      resolve(updatedDocument);
    }, 800);
  });
};

export const mockDeleteDocument = (id: string): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate successful deletion
      resolve(true);
    }, 600);
  });
}; 