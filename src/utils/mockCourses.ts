import {
  Course,
  getRandomId,
  getRandomItem,
  getRandomItems,
  getRandomNumber,
  getRandomDate,
  getRandomBoolean,
  ethiopianCourseNames,
  commonCourseSubjects,
  getRandomEthiopianPerson
} from './mockData';
import { allMockUsers } from './mockAuth';
import { UserRole } from '../types/auth';

// Get teacher info
const getTeacherInfo = (teacherId: string) => {
  const teacher = allMockUsers.find(user => user.id === teacherId && user.role === UserRole.TEACHER);
  return teacher ? {
    id: teacher.id,
    name: `${teacher.profile.firstName} ${teacher.profile.lastName}`
  } : null;
};

// Generate courses with Ethiopian context
export const generateCourses = (count: number = 30): Course[] => {
  // Get all teachers
  const teachers = allMockUsers.filter(user => user.role === UserRole.TEACHER);
  
  // Get all students
  const students = allMockUsers.filter(user => user.role === UserRole.STUDENT);
  
  // Generate course codes
  const generateCourseCode = (name: string): string => {
    const words = name.split(' ');
    let code = '';
    
    if (words.length > 1) {
      // Use first letters of first 3 words
      code = words.slice(0, 3).map(word => word.charAt(0).toUpperCase()).join('');
    } else {
      // Use first 3 letters of the word
      code = name.substr(0, 3).toUpperCase();
    }
    
    // Add a random number
    code += getRandomNumber(100, 999);
    
    return code;
  };
  
  return Array.from({ length: count }, () => {
    // Combine Ethiopian course names with common subjects for variety
    const allCourseNames = [...ethiopianCourseNames, ...commonCourseSubjects];
    const name = getRandomItem(allCourseNames);
    
    // Assign a teacher
    const teacher = getRandomItem(teachers);
    
    // Assign random number of students
    const studentCount = getRandomNumber(15, 40);
    const assignedStudents = getRandomItems(students.map(s => s.id), studentCount);
    
    // Generate schedule
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const scheduleDays = getRandomItems(days, getRandomNumber(1, 3));
    
    const schedule = scheduleDays.map(day => {
      const startHour = getRandomNumber(8, 15);
      const endHour = startHour + getRandomNumber(1, 2);
      
      return {
        day,
        startTime: `${startHour.toString().padStart(2, '0')}:${['00', '30'][getRandomNumber(0, 1)]}`,
        endTime: `${endHour.toString().padStart(2, '0')}:${['00', '30'][getRandomNumber(0, 1)]}`,
        room: `Room ${getRandomNumber(101, 320)}`
      };
    });
    
    // Generate course materials
    const materialCount = getRandomNumber(3, 10);
    const materials = Array.from({ length: materialCount }, (_, index) => {
      const materialTypes = ['PDF', 'Slide', 'Video', 'Document', 'Link', 'Assignment'];
      const type = getRandomItem(materialTypes);
      
      const titles = [
        'Course Syllabus',
        'Lecture Notes',
        'Chapter Summary',
        'Practice Exercises',
        'Supplementary Reading',
        'Assignment Guidelines',
        'Reference Material',
        'Study Guide',
        'Quiz Questions',
        'Exam Preparation'
      ];
      
      return {
        id: (index + 1).toString(),
        title: `${getRandomItem(titles)} - ${name}`,
        type,
        url: `https://example.com/materials/${getRandomId()}`,
        uploadDate: getRandomDate(new Date(new Date().setMonth(new Date().getMonth() - 3)), new Date())
      };
    });
    
    return {
      id: getRandomId(),
      name,
      code: generateCourseCode(name),
      description: `This course covers the fundamentals of ${name} with Ethiopian context and applications.`,
      credits: getRandomItem([2, 3, 4, 5]),
      teacherId: teacher.id,
      teacherName: `${teacher.profile.firstName} ${teacher.profile.lastName}`,
      schedule,
      students: assignedStudents,
      materials,
      active: getRandomBoolean()
    };
  });
};

// Mock API functions
export const mockFetchCourses = (
  params: {
    teacherId?: string;
    studentId?: string;
    active?: boolean;
    searchTerm?: string;
  } = {}
): Promise<{ courses: Course[]; pagination: { total: number } }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let courses = generateCourses(40);
      
      // Filter by teacherId if provided
      if (params.teacherId) {
        courses = courses.filter(course => course.teacherId === params.teacherId);
      }
      
      // Filter by studentId if provided
      if (params.studentId) {
        courses = courses.filter(course => course.students.includes(params.studentId!));
      }
      
      // Filter by active status if provided
      if (params.active !== undefined) {
        courses = courses.filter(course => course.active === params.active);
      }
      
      // Filter by search term if provided
      if (params.searchTerm) {
        const term = params.searchTerm.toLowerCase();
        courses = courses.filter(course => 
          course.name.toLowerCase().includes(term) || 
          course.code.toLowerCase().includes(term) ||
          course.description.toLowerCase().includes(term)
        );
      }
      
      resolve({
        courses,
        pagination: {
          total: courses.length
        }
      });
    }, 800);
  });
};

export const mockFetchCourseById = (id: string): Promise<Course | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const courses = generateCourses(40);
      const course = courses.find(c => c.id === id);
      
      resolve(course || null);
    }, 500);
  });
};

export const mockCreateCourse = (courseData: Partial<Course>): Promise<Course> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newCourse: Course = {
        id: getRandomId(),
        name: courseData.name || 'New Course',
        code: courseData.code || `CRS${getRandomNumber(100, 999)}`,
        description: courseData.description || 'Course description',
        credits: courseData.credits || 3,
        teacherId: courseData.teacherId || '',
        teacherName: courseData.teacherName || '',
        schedule: courseData.schedule || [],
        students: courseData.students || [],
        materials: courseData.materials || [],
        active: courseData.active !== undefined ? courseData.active : true
      };
      
      resolve(newCourse);
    }, 1000);
  });
};

export const mockUpdateCourse = (id: string, courseData: Partial<Course>): Promise<Course> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingCourse = await mockFetchCourseById(id);
      
      if (!existingCourse) {
        throw new Error('Course not found');
      }
      
      const updatedCourse: Course = {
        ...existingCourse,
        ...courseData,
        id // Ensure ID doesn't change
      };
      
      resolve(updatedCourse);
    }, 800);
  });
}; 