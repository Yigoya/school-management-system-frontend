import { 
  getRandomId, 
  getRandomItem, 
  getRandomItems, 
  getRandomNumber, 
  getRandomDate, 
  getRandomBoolean,
  getRandomEthiopianPerson,
  getRandomPhoneNumber,
  getRandomAddress,
  ethiopianCities,
  ethiopianRegions
} from './mockData';
import { allMockUsers } from './mockAuth';
import { UserRole } from '../types/auth';
import { Student, StudentListResponse } from '../types/student';

// Academic programs
const academicPrograms = [
  'Computer Science', 
  'Business Administration', 
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Accounting',
  'Economics', 
  'Education',
  'Agriculture',
  'Health Sciences',
  'Social Work',
  'Law',
  'Humanities'
];

// Criminal offenses for mock data
const crimeTypes = ['MINOR', 'MODERATE', 'SERIOUS', 'SEVERE'];

// Generate a list of students with more detailed information
const generateMockStudents = (count: number = 50): Student[] => {
  return Array.from({ length: count }, (_, index) => {
    // Find a user with STUDENT role to associate
    const studentUser = allMockUsers.find(user => user.role === UserRole.STUDENT && user.id === (index + 3).toString());
    const person = studentUser 
      ? { 
          firstName: studentUser.profile.firstName, 
          lastName: studentUser.profile.lastName,
          gender: studentUser.profile.firstName.endsWith('a') ? 'FEMALE' : 'MALE' 
        }
      : getRandomEthiopianPerson(getRandomBoolean() ? 'male' : 'female');
    
    // Create enrollment date between 1-4 years ago
    const today = new Date();
    const yearOffset = getRandomNumber(1, 4);
    const enrollmentDate = new Date(today.getFullYear() - yearOffset, getRandomNumber(0, 8), getRandomNumber(1, 28));
    
    // Create sentence dates
    const sentenceStart = new Date(enrollmentDate);
    sentenceStart.setMonth(sentenceStart.getMonth() - getRandomNumber(1, 12));
    
    // Sentence end 2-10 years from sentence start
    const sentenceEnd = new Date(sentenceStart);
    sentenceEnd.setFullYear(sentenceEnd.getFullYear() + getRandomNumber(2, 10));
    
    // Security level based on crime type
    const crimeType = getRandomItem(crimeTypes);
    const securityLevel = 
      crimeType === 'MINOR' ? getRandomNumber(1, 2) :
      crimeType === 'MODERATE' ? getRandomNumber(2, 3) :
      crimeType === 'SERIOUS' ? getRandomNumber(3, 4) :
      getRandomNumber(4, 5);
    
    // Academic information
    const currentSemester = yearOffset * 2 - (getRandomBoolean() ? 0 : 1);
    const program = getRandomItem(academicPrograms);
    const gpa = (getRandomNumber(20, 40) / 10).toFixed(2);
    const credits = currentSemester * getRandomNumber(12, 18);
    
    // Awards and achievements
    const hasAwards = getRandomBoolean() && getRandomBoolean();
    const awards = hasAwards 
      ? getRandomItems([
          'Academic Excellence Award',
          'Leadership Award',
          'Most Improved Student',
          'Outstanding Achievement in Mathematics',
          'Outstanding Achievement in Science',
          'Outstanding Achievement in Arts',
          'Outstanding Community Service',
          'Perfect Attendance Award'
        ], getRandomNumber(1, 3))
      : [];
    
    // Skills and competencies
    const skills = getRandomItems([
      'Computer Programming',
      'Carpentry',
      'Welding',
      'Plumbing',
      'Electrical Work',
      'Cooking',
      'Gardening',
      'Automotive Repair',
      'Music',
      'Art',
      'Writing',
      'Public Speaking',
      'Teaching',
      'Mathematical Skills',
      'Problem Solving'
    ], getRandomNumber(2, 6));
    
    // Behavioral record
    const behaviorIncidents = getRandomNumber(0, securityLevel * 2);
    const behaviorPoints = 100 - (behaviorIncidents * getRandomNumber(5, 15));
    
    // Create student object
    return {
      id: studentUser?.id || (index + 101).toString(),
      registrationId: `STU-${getRandomNumber(1000, 9999)}-${enrollmentDate.getFullYear()}`,
      enrollmentDate: enrollmentDate.toISOString().split('T')[0],
      currentSemester,
      userId: studentUser?.id || (index + 101).toString(),
      isActive: getRandomBoolean() || getRandomBoolean(), // Bias toward active
      user: {
        id: studentUser?.id || (index + 101).toString(),
        email: studentUser?.email || `${person.firstName.toLowerCase()}.${person.lastName.toLowerCase()}@student.school.et`,
        role: 'STUDENT',
        isActive: true,
        preferredLanguage: getRandomItem(['en', 'am']),
        profile: {
          firstName: person.firstName,
          lastName: person.lastName,
          gender: person.gender === 'male' ? 'MALE' : 'FEMALE',
          phone: getRandomPhoneNumber(),
          address: getRandomAddress(),
          photoUrl: studentUser?.profile.photoUrl || `https://randomuser.me/api/portraits/${person.gender === 'male' ? 'men' : 'women'}/${getRandomNumber(10, 70)}.jpg`
        }
      },
      inmateInfo: {
        inmateId: `INM-${getRandomNumber(10000, 99999)}`,
        sentenceStart: sentenceStart.toISOString().split('T')[0],
        sentenceEnd: sentenceEnd.toISOString().split('T')[0],
        crimeType: crimeType as any,
        securityLevel,
        medicalNotes: getRandomBoolean() 
          ? getRandomItem([
              'No significant medical issues',
              'Requires regular medication for asthma',
              'History of hypertension, on medication',
              'Mild allergies to dust and pollen',
              'Occasional migraine headaches',
              'Needs glasses for reading',
              'Has diabetes, requires insulin monitoring'
            ])
          : undefined,
        emergencyContact: getRandomBoolean()
          ? `${getRandomEthiopianPerson().firstName} ${getRandomEthiopianPerson().lastName} (${getRandomItem(['Parent', 'Sibling', 'Spouse', 'Relative'])}): ${getRandomPhoneNumber()}`
          : undefined
      },
      // Extended information
      academicInfo: {
        program,
        gpa: parseFloat(gpa),
        creditsEarned: credits,
        creditsRequired: 120,
        academicStanding: parseFloat(gpa) >= 3.5 
          ? 'Excellent' 
          : parseFloat(gpa) >= 3.0 
            ? 'Good' 
            : parseFloat(gpa) >= 2.5 
              ? 'Satisfactory' 
              : 'Needs Improvement',
        scholarships: getRandomBoolean() && parseFloat(gpa) > 3.0
          ? [{
              name: getRandomItem(['Merit Scholarship', 'Academic Excellence Scholarship', 'Leadership Scholarship']),
              amount: getRandomNumber(1000, 5000),
              startDate: enrollmentDate.toISOString().split('T')[0],
              endDate: new Date(enrollmentDate.getFullYear() + 4, enrollmentDate.getMonth(), enrollmentDate.getDate()).toISOString().split('T')[0]
            }]
          : [],
        awards,
      },
      skills,
      behavioralRecord: {
        points: behaviorPoints,
        incidents: Array.from({ length: behaviorIncidents }, () => ({
          date: getRandomDate(enrollmentDate, new Date()).toISOString().split('T')[0],
          description: getRandomItem([
            'Verbal altercation with another student',
            'Missed mandatory program',
            'Unauthorized area',
            'Contraband found during search',
            'Refused to follow instructions',
            'Disruptive behavior during class',
            'Late return from authorized leave'
          ]),
          severity: getRandomItem(['Low', 'Medium', 'High']),
          resolution: getRandomItem([
            'Verbal warning',
            'Written warning',
            'Loss of privileges for 1 week',
            'Assigned extra duties',
            'Referred to counseling',
            'Restricted from activities'
          ])
        })),
        commendations: getRandomNumber(0, 5),
      },
      releasePreparation: {
        completed: getRandomItems([
          'Life Skills Workshop',
          'Job Readiness Training',
          'Financial Literacy Course',
          'Conflict Resolution',
          'Substance Abuse Prevention',
          'Computer Skills',
          'Interview Preparation'
        ], getRandomNumber(0, 4)),
        progress: getRandomNumber(0, 100),
        counselingHours: getRandomNumber(10, 100),
        jobProspects: getRandomItems([
          'Construction',
          'Food Service',
          'Retail',
          'Manufacturing',
          'Landscaping',
          'Office Administration',
          'Technology',
          'Auto Repair'
        ], getRandomNumber(0, 3))
      }
    };
  });
};

// Create mock students
const mockStudents = generateMockStudents(50);

// API endpoints
export const mockFetchStudents = (params: any = {}): Promise<StudentListResponse> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      let filteredStudents = [...mockStudents];
      
      // Apply search filter
      if (params.search) {
        const searchLower = params.search.toLowerCase();
        filteredStudents = filteredStudents.filter(student => 
          student.user.profile.firstName.toLowerCase().includes(searchLower) ||
          student.user.profile.lastName.toLowerCase().includes(searchLower) ||
          student.registrationId.toLowerCase().includes(searchLower) ||
          student.inmateInfo.inmateId.toLowerCase().includes(searchLower)
        );
      }
      
      // Apply gender filter
      if (params.gender) {
        filteredStudents = filteredStudents.filter(student => 
          student.user.profile.gender === params.gender
        );
      }
      
      // Apply crime type filter
      if (params.crimeType) {
        filteredStudents = filteredStudents.filter(student => 
          student.inmateInfo.crimeType === params.crimeType
        );
      }
      
      // Apply security level filter
      if (params.securityLevel) {
        filteredStudents = filteredStudents.filter(student => 
          student.inmateInfo.securityLevel === parseInt(params.securityLevel)
        );
      }
      
      // Apply semester filter
      if (params.currentSemester) {
        filteredStudents = filteredStudents.filter(student => 
          student.currentSemester === parseInt(params.currentSemester)
        );
      }
      
      // Apply active status filter
      if (params.isActive !== undefined) {
        const isActive = params.isActive === 'true';
        filteredStudents = filteredStudents.filter(student => student.isActive === isActive);
      }
      
      // Apply enrollment date range filter
      if (params.enrollmentDateFrom) {
        filteredStudents = filteredStudents.filter(student => 
          new Date(student.enrollmentDate) >= new Date(params.enrollmentDateFrom)
        );
      }
      
      if (params.enrollmentDateTo) {
        filteredStudents = filteredStudents.filter(student => 
          new Date(student.enrollmentDate) <= new Date(params.enrollmentDateTo)
        );
      }
      
      // Calculate pagination
      const page = params.page ? parseInt(params.page) : 1;
      const limit = params.limit ? parseInt(params.limit) : 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      
      // Get paginated results
      const paginatedStudents = filteredStudents.slice(startIndex, endIndex);
      
      // Create response
      const response: StudentListResponse = {
        data: paginatedStudents,
        pagination: {
          total: filteredStudents.length,
          page,
          limit,
          totalPages: Math.ceil(filteredStudents.length / limit)
        }
      };
      
      resolve(response);
    }, 800);
  });
};

// Fetch student by ID
export const mockFetchStudentById = (id: string): Promise<{ status: string; data: Student }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const student = mockStudents.find(student => student.id === id);
      
      if (student) {
        resolve({
          status: 'success',
          data: student
        });
      } else {
        reject(new Error('Student not found'));
      }
    }, 500);
  });
};

// Create a new student
export const mockCreateStudent = (formData: FormData): Promise<{ status: string; data: Student }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate a new student with the provided form data
      const newId = (mockStudents.length + 1).toString();
      const person = getRandomEthiopianPerson();
      
      const newStudent: Student = {
        id: newId,
        registrationId: `STU-${getRandomNumber(1000, 9999)}-${new Date().getFullYear()}`,
        enrollmentDate: new Date().toISOString().split('T')[0],
        currentSemester: 1,
        userId: newId,
        isActive: true,
        user: {
          id: newId,
          email: formData.get('email') as string || `${person.firstName.toLowerCase()}.${person.lastName.toLowerCase()}@student.school.et`,
          role: 'STUDENT',
          isActive: true,
          preferredLanguage: 'en',
          profile: {
            firstName: formData.get('firstName') as string || person.firstName,
            lastName: formData.get('lastName') as string || person.lastName,
            gender: formData.get('gender') as string || (person.gender === 'male' ? 'MALE' : 'FEMALE'),
            phone: formData.get('phone') as string || getRandomPhoneNumber(),
            address: formData.get('address') as string || getRandomAddress(),
            photoUrl: `https://randomuser.me/api/portraits/${person.gender === 'male' ? 'men' : 'women'}/${getRandomNumber(10, 70)}.jpg`
          }
        },
        inmateInfo: {
          inmateId: formData.get('inmateInfo[inmateId]') as string || `INM-${getRandomNumber(10000, 99999)}`,
          sentenceStart: formData.get('inmateInfo[sentenceStart]') as string || new Date().toISOString().split('T')[0],
          sentenceEnd: formData.get('inmateInfo[sentenceEnd]') as string || new Date(new Date().setFullYear(new Date().getFullYear() + 5)).toISOString().split('T')[0],
          crimeType: formData.get('inmateInfo[crimeType]') as any || getRandomItem(crimeTypes),
          securityLevel: parseInt(formData.get('inmateInfo[securityLevel]') as string) || getRandomNumber(1, 5),
          medicalNotes: formData.get('inmateInfo[medicalNotes]') as string || undefined,
          emergencyContact: formData.get('inmateInfo[emergencyContact]') as string || undefined
        },
        // Default extended information
        academicInfo: {
          program: getRandomItem(academicPrograms),
          gpa: 0.0,
          creditsEarned: 0,
          creditsRequired: 120,
          academicStanding: 'New Admission',
          scholarships: [],
          awards: [],
        },
        skills: [],
        behavioralRecord: {
          points: 100,
          incidents: [],
          commendations: 0,
        },
        releasePreparation: {
          completed: [],
          progress: 0,
          counselingHours: 0,
          jobProspects: []
        }
      };
      
      // Add to mock database
      mockStudents.push(newStudent);
      
      resolve({
        status: 'success',
        data: newStudent
      });
    }, 1000);
  });
};

// Update an existing student
export const mockUpdateStudent = ({ id, data }: { id: string; data: FormData }): Promise<{ status: string; data: Student }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const studentIndex = mockStudents.findIndex(student => student.id === id);
      
      if (studentIndex === -1) {
        reject(new Error('Student not found'));
        return;
      }
      
      const student = { ...mockStudents[studentIndex] };
      
      // Update basic profile info
      if (data.get('firstName')) {
        student.user.profile.firstName = data.get('firstName') as string;
      }
      
      if (data.get('lastName')) {
        student.user.profile.lastName = data.get('lastName') as string;
      }
      
      if (data.get('gender')) {
        student.user.profile.gender = data.get('gender') as any;
      }
      
      if (data.get('phone')) {
        student.user.profile.phone = data.get('phone') as string;
      }
      
      if (data.get('address')) {
        student.user.profile.address = data.get('address') as string;
      }
      
      // Update inmate info
      if (data.get('inmateInfo[inmateId]')) {
        student.inmateInfo.inmateId = data.get('inmateInfo[inmateId]') as string;
      }
      
      if (data.get('inmateInfo[securityLevel]')) {
        student.inmateInfo.securityLevel = parseInt(data.get('inmateInfo[securityLevel]') as string);
      }
      
      if (data.get('inmateInfo[medicalNotes]')) {
        student.inmateInfo.medicalNotes = data.get('inmateInfo[medicalNotes]') as string;
      }
      
      if (data.get('inmateInfo[emergencyContact]')) {
        student.inmateInfo.emergencyContact = data.get('inmateInfo[emergencyContact]') as string;
      }
      
      if (data.get('isActive') !== null) {
        student.isActive = (data.get('isActive') as string) === 'true';
      }
      
      // Update the student in the mock database
      mockStudents[studentIndex] = student;
      
      resolve({
        status: 'success',
        data: student
      });
    }, 800);
  });
};

// Delete a student
export const mockDeleteStudent = (id: string): Promise<{ status: string; message: string }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const studentIndex = mockStudents.findIndex(student => student.id === id);
      
      if (studentIndex === -1) {
        reject(new Error('Student not found'));
        return;
      }
      
      // Remove from mock database
      mockStudents.splice(studentIndex, 1);
      
      resolve({
        status: 'success',
        message: 'Student deleted successfully'
      });
    }, 600);
  });
};

// Upload student photo
export const mockUploadStudentPhoto = ({ id, photo }: { id: string; photo: FormData }): Promise<{ status: string; data: { photoUrl: string } }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const studentIndex = mockStudents.findIndex(student => student.id === id);
      
      if (studentIndex === -1) {
        reject(new Error('Student not found'));
        return;
      }
      
      // Generate random photo URL
      const gender = mockStudents[studentIndex].user.profile.gender === 'MALE' ? 'men' : 'women';
      const photoNumber = getRandomNumber(1, 99);
      const photoUrl = `https://randomuser.me/api/portraits/${gender}/${photoNumber}.jpg`;
      
      // Update the student's photo
      mockStudents[studentIndex].user.profile.photoUrl = photoUrl;
      
      resolve({
        status: 'success',
        data: { photoUrl }
      });
    }, 1200);
  });
};

// Generate student reports
export const mockGenerateStudentReport = (params: { studentId?: string; reportType?: string } = {}): Promise<any> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!params.studentId) {
        // General students report
        resolve({
          title: 'Students Performance Report',
          generatedDate: new Date().toISOString(),
          summary: {
            totalStudents: mockStudents.length,
            activeStudents: mockStudents.filter(s => s.isActive).length,
            averageGPA: parseFloat((mockStudents.reduce((sum, s) => sum + (s.academicInfo?.gpa || 0), 0) / mockStudents.length).toFixed(2)),
            programDistribution: academicPrograms.map(program => ({
              program,
              count: mockStudents.filter(s => s.academicInfo?.program === program).length
            })).filter(p => p.count > 0),
            securityLevelDistribution: [1, 2, 3, 4, 5].map(level => ({
              level,
              count: mockStudents.filter(s => s.inmateInfo.securityLevel === level).length
            }))
          }
        });
        return;
      }
      
      // Individual student report
      const student = mockStudents.find(s => s.id === params.studentId);
      
      if (!student) {
        resolve({ error: 'Student not found' });
        return;
      }
      
      // Basic report with all student information
      const report = {
        studentId: student.id,
        registrationId: student.registrationId,
        fullName: `${student.user.profile.firstName} ${student.user.profile.lastName}`,
        enrollmentDate: student.enrollmentDate,
        academicSummary: {
          program: student.academicInfo?.program,
          currentSemester: student.currentSemester,
          gpa: student.academicInfo?.gpa,
          creditsEarned: student.academicInfo?.creditsEarned,
          creditsRequired: student.academicInfo?.creditsRequired,
          academicStanding: student.academicInfo?.academicStanding,
          scholarships: student.academicInfo?.scholarships,
          awards: student.academicInfo?.awards
        },
        behavioralSummary: {
          points: student.behavioralRecord?.points,
          incidentCount: student.behavioralRecord?.incidents.length,
          commendations: student.behavioralRecord?.commendations
        },
        releasePreparation: student.releasePreparation,
        inmateInfo: {
          inmateId: student.inmateInfo.inmateId,
          securityLevel: student.inmateInfo.securityLevel,
          sentenceStart: student.inmateInfo.sentenceStart,
          sentenceEnd: student.inmateInfo.sentenceEnd,
          crimeType: student.inmateInfo.crimeType
        }
      };
      
      resolve(report);
    }, 1000);
  });
}; 