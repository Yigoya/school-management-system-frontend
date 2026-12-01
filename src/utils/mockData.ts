import { UserRole } from '../types/auth';

// Ethiopian Names
const ethiopianFirstNames = {
  male: [
    'Abebe', 'Bekele', 'Tadesse', 'Mulugeta', 'Girma', 'Haile', 'Tesfaye', 'Solomon', 'Yonas', 'Dawit',
    'Mekonnen', 'Getachew', 'Tewodros', 'Alemayehu', 'Berhanu', 'Kidane', 'Tilahun', 'Mengistu', 'Nebiyou', 'Tamrat',
    'Yared', 'Zerihun', 'Fasil', 'Eshetu', 'Dereje', 'Endalkachew', 'Habtamu', 'Melaku', 'Getnet', 'Yohannes'
  ],
  female: [
    'Tigist', 'Hiwot', 'Selamawit', 'Meron', 'Yordanos', 'Rahel', 'Bethlehem', 'Hiwet', 'Kidist', 'Meskerem',
    'Mahlet', 'Mekdes', 'Tizita', 'Hanna', 'Eden', 'Hirut', 'Konjit', 'Tsion', 'Genet', 'Emebet',
    'Seble', 'Adanech', 'Aster', 'Marta', 'Senait', 'Birtukan', 'Yeabsira', 'Tinsae', 'Bezawit', 'Fitsum'
  ]
};

const ethiopianLastNames = [
  'Haile', 'Gebremariam', 'Tekle', 'Demissie', 'Kebede', 'Tesfaye', 'Assefa', 'Abebe', 'Tadesse', 'Bekele',
  'Negash', 'Tsegaye', 'Alemayehu', 'Desta', 'Teshome', 'Mekonnen', 'Alemu', 'Mengistu', 'Yilma', 'Wolde',
  'Gizaw', 'Fikre', 'Birhanu', 'Girma', 'Mulugeta', 'Ayana', 'Woldemariam', 'Getachew', 'Lemma', 'Teshager',
  'Bogale', 'Ayele', 'Tilahun', 'Gashaw', 'Dejene', 'Meshesha', 'Belay', 'Asfaw', 'Nigussie', 'Worku'
];

// Ethiopian Cities
const ethiopianCities = [
  'Addis Ababa', 'Dire Dawa', 'Bahir Dar', 'Gondar', 'Mekele',
  'Hawassa', 'Adama', 'Jimma', 'Dessie', 'Debre Berhan',
  'Shashemene', 'Bishoftu', 'Sodo', 'Arba Minch', 'Harar',
  'Debre Markos', 'Kombolcha', 'Woldiya', 'Axum', 'Nekemte'
];

// Ethiopian Regions
const ethiopianRegions = [
  'Oromia', 'Amhara', 'SNNPR', 'Tigray', 'Afar',
  'Somali', 'Benishangul-Gumuz', 'Gambela', 'Harari', 'Addis Ababa',
  'Sidama', 'South West Ethiopia'
];

// Ethiopian School Names
const ethiopianSchoolNames = [
  'Abyssinia Primary School', 'Addis Ketema Secondary School', 'Bole Academy', 
  'Debre Berhan University', 'Ethio-Parents School', 
  'Gondar Comprehensive High School', 'Hawassa University',
  'Jimma University', 'Mekelle Institute of Technology',
  'Oromia Science Academy', 'Queen Sheba Elementary School',
  'Saint Mary Catholic School', 'Tigray Technical College',
  'Unity University', 'Yekatit 12 Preparatory School',
  'Zeila Model School', 'Admas University', 'Bahir Dar Academy',
  'Ethiopian Civil Service University', 'Federal TVET Institute'
];

// Ethiopian Course Names
const ethiopianCourseNames = [
  'Amharic Language and Literature', 'Ethiopian History', 'Ge\'ez Script',
  'Ethiopian Geography', 'Oromo Language', 'Tigrinya Language',
  'Ancient Ethiopian Civilizations', 'Ethiopian Economics', 'Ethiopian Art History',
  'Ethiopian Music and Dance', 'Ethiopian Law and Governance', 'Ethiopian Agriculture',
  'Ethiopian Mathematical Traditions', 'Ethiopian Philosophy', 'Ethiopian Engineering',
  'Ethiopian Literature', 'Ethiopian Civics and Ethics', 'Ethiopian Cultural Studies',
  'Traditional Ethiopian Medicine', 'Ethiopian Environmental Science'
];

// Common Course Subjects
const commonCourseSubjects = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Language',
  'Information Technology', 'Computer Science', 'Geography', 'History',
  'Social Studies', 'Physical Education', 'Business Studies', 'Economics',
  'Accounting', 'Foreign Languages', 'Music', 'Art', 'Drama',
  'Entrepreneurship', 'Civic Education'
];

// Document types
const documentTypes = [
  'Student ID Card', 'Course Registration Form', 'Transcript',
  'Certificate', 'Diploma', 'Recommendation Letter', 'Application Form',
  'Medical Report', 'Scholarship Document', 'Exam Registration',
  'Report Card', 'Attendance Sheet', 'Parent Consent Form',
  'Student Agreement', 'Transfer Certificate', 'Achievement Certificate',
  'Academic Calendar', 'Course Syllabus', 'Student Handbook',
  'Disciplinary Record'
];

// Helper functions
export const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const getRandomItems = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const getRandomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

export const getRandomBoolean = (): boolean => {
  return Math.random() >= 0.5;
};

export const getRandomId = (): string => {
  return Math.random().toString(36).substring(2, 15);
};

export const getRandomEthiopianPerson = (gender?: 'male' | 'female'): { firstName: string; lastName: string; gender: string } => {
  const selectedGender = gender || (Math.random() > 0.5 ? 'male' : 'female');
  return {
    firstName: getRandomItem(selectedGender === 'male' ? ethiopianFirstNames.male : ethiopianFirstNames.female),
    lastName: getRandomItem(ethiopianLastNames),
    gender: selectedGender
  };
};

export const getRandomPhoneNumber = (): string => {
  // Ethiopian mobile number formats
  const prefixes = ['091', '092', '093', '094', '095', '096', '097', '098', '099'];
  const randomPrefix = getRandomItem(prefixes);
  const randomSuffix = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
  return `${randomPrefix}${randomSuffix}`;
};

export const getRandomEmail = (firstName: string, lastName: string): string => {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'aau.edu.et', 'ju.edu.et', 'mu.edu.et', 'dbu.edu.et'];
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(domains)}`;
};

export const getRandomAddress = (): string => {
  const subcities = [
    'Bole', 'Yeka', 'Kirkos', 'Arada', 'Lideta', 
    'Addis Ketema', 'Nifas Silk-Lafto', 'Kolfe Keranio', 'Akaki Kaliti', 'Gulele'
  ];
  
  const kebeles = Array.from({ length: 15 }, (_, i) => `Kebele ${i + 1}`);
  const houseNumbers = Array.from({ length: 1000 }, (_, i) => `HN-${i + 100}`);
  
  const city = getRandomItem(ethiopianCities);
  const subcity = city === 'Addis Ababa' ? getRandomItem(subcities) : '';
  const kebele = getRandomItem(kebeles);
  const houseNumber = getRandomItem(houseNumbers);
  
  return `${houseNumber}, ${kebele}, ${subcity ? subcity + ', ' : ''}${city}, Ethiopia`;
};

export {
  ethiopianFirstNames,
  ethiopianLastNames,
  ethiopianCities,
  ethiopianRegions,
  ethiopianSchoolNames,
  ethiopianCourseNames,
  commonCourseSubjects,
  documentTypes
};

// Mock Data Schema and Types
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date;
  email: string;
  phoneNumber: string;
  address: string;
  enrollmentDate: Date;
  studentId: string;
  guardianName: string;
  guardianContact: string;
  grade: string;
  section: string;
  photoUrl?: string;
  active: boolean;
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date;
  email: string;
  phoneNumber: string;
  address: string;
  employmentDate: Date;
  teacherId: string;
  qualifications: string[];
  specialization: string;
  courses: string[];
  photoUrl?: string;
  active: boolean;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  credits: number;
  teacherId: string;
  teacherName: string;
  schedule: {
    day: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
  students: string[];
  materials: {
    id: string;
    title: string;
    type: string;
    url: string;
    uploadDate: Date;
  }[];
  active: boolean;
}

export interface Attendance {
  id: string;
  date: Date;
  courseId: string;
  courseName: string;
  teacherId: string;
  records: {
    studentId: string;
    studentName: string;
    status: 'present' | 'absent' | 'late' | 'excused';
    remark?: string;
  }[];
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  examDate: Date;
  duration: number; // in minutes
  totalMarks: number;
  passingMarks: number;
  description?: string;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  questions?: {
    id: string;
    questionText: string;
    questionType: 'multiple-choice' | 'true-false' | 'essay' | 'short-answer';
    options?: string[];
    correctAnswer?: string | string[];
    marks: number;
  }[];
  results?: {
    studentId: string;
    studentName: string;
    marks: number;
    percentage: number;
    grade: string;
    status: 'pass' | 'fail';
    feedback?: string;
  }[];
}

export interface Document {
  id: string;
  title: string;
  type: string;
  description?: string;
  fileUrl: string;
  uploadDate: Date;
  expiryDate?: Date;
  size: number; // in KB
  owner: {
    id: string;
    name: string;
    role: string;
  };
  accessLevel: 'public' | 'restricted' | 'private';
  tags: string[];
}

export interface Report {
  id: string;
  title: string;
  description: string;
  generatedDate: Date;
  type: 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
  period: {
    startDate: Date;
    endDate: Date;
  };
  data: any; // This will vary based on report type
  status: 'draft' | 'published' | 'archived';
  createdBy: {
    id: string;
    name: string;
    role: string;
  };
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  photoUrl?: string;
  lastLogin?: Date;
  active: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: Date;
  isRead: boolean;
  link?: string;
}

export interface DashboardStats {
  students: {
    total: number;
    active: number;
    newThisMonth: number;
    byGender: {
      male: number;
      female: number;
    };
    byGrade: Record<string, number>;
  };
  teachers: {
    total: number;
    active: number;
    newThisMonth: number;
    byGender: {
      male: number;
      female: number;
    };
  };
  courses: {
    total: number;
    active: number;
    mostPopular: {
      id: string;
      name: string;
      enrollmentCount: number;
    }[];
  };
  attendance: {
    averageRate: number;
    byDay: Record<string, number>;
    byGrade: Record<string, number>;
  };
  exams: {
    scheduled: number;
    completed: number;
    averageScore: number;
    passingRate: number;
  };
  recentActivities: {
    id: string;
    type: string;
    description: string;
    date: Date;
    user: {
      id: string;
      name: string;
      role: string;
    };
  }[];
} 