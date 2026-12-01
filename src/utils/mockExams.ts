import {
  Exam,
  getRandomId,
  getRandomItem,
  getRandomItems,
  getRandomNumber,
  getRandomDate,
  getRandomBoolean
} from './mockData';
import { mockFetchCourses } from './mockCourses';
import { allMockUsers } from './mockAuth';
import { UserRole } from '../types/auth';

// Get student info
const getStudentInfo = (studentId: string) => {
  const student = allMockUsers.find(user => user.id === studentId && user.role === UserRole.STUDENT);
  return student ? {
    id: student.id,
    name: `${student.profile.firstName} ${student.profile.lastName}`
  } : null;
};

// Generate examination with Ethiopian context
export const generateExams = async (count: number = 15): Promise<Exam[]> => {
  // Get courses data
  const coursesResponse = await mockFetchCourses({ active: true });
  const courses = coursesResponse.courses;
  
  // Exam titles with Ethiopian context
  const examTitles = [
    'First Quarter Assessment',
    'Mid-Term Examination',
    'Final Examination',
    'Practical Assessment',
    'Oral Examination',
    'Ethiopian National Exam Practice',
    'Short Quiz',
    'Pop Quiz',
    'Entrance Examination',
    'Remedial Test',
    'Challenge Assessment',
    'University Entrance Exam Preparation'
  ];
  
  // Exam statuses with weighted randomization
  const getExamStatus = (): 'scheduled' | 'ongoing' | 'completed' | 'cancelled' => {
    const random = Math.random() * 100;
    if (random < 25) return 'scheduled';
    if (random < 35) return 'ongoing';
    if (random < 95) return 'completed';
    return 'cancelled';
  };
  
  // Get random future date (for scheduled exams)
  const getFutureDate = (): Date => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + getRandomNumber(1, 30));
    return futureDate;
  };
  
  // Get random past date (for completed exams)
  const getPastDate = (): Date => {
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - getRandomNumber(1, 60));
    return pastDate;
  };
  
  return Promise.all(
    Array.from({ length: count }, async () => {
      const course = getRandomItem(courses);
      const status = getExamStatus();
      
      // Set appropriate date based on status
      let examDate: Date;
      if (status === 'scheduled' || status === 'ongoing') {
        examDate = getFutureDate();
      } else {
        examDate = getPastDate();
      }
      
      const totalMarks = getRandomItem([50, 100, 150, 200]);
      const passingMarks = Math.round(totalMarks * 0.4); // 40% passing grade
      
      // Generate exam questions for completed or scheduled exams
      type QuestionType = 'multiple-choice' | 'true-false' | 'essay' | 'short-answer';
      const questionTypes: QuestionType[] = ['multiple-choice', 'true-false', 'essay', 'short-answer'];
      
      const questions = status !== 'cancelled' ? Array.from({ length: getRandomNumber(5, 20) }, (_, index) => {
        const questionType: QuestionType = getRandomItem(questionTypes);
        
        // Generate appropriate question based on type
        let options: string[] = [];
        let correctAnswer: string | string[] | undefined;
        
        if (questionType === 'multiple-choice') {
          options = [
            'Option A',
            'Option B',
            'Option C',
            'Option D'
          ];
          correctAnswer = getRandomItem(options);
        } else if (questionType === 'true-false') {
          options = ['True', 'False'];
          correctAnswer = getRandomItem(options);
        }
        
        const marksPerQuestion = Math.round(totalMarks / getRandomNumber(10, 20));
        
        return {
          id: (index + 1).toString(),
          questionText: `Question ${index + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit?`,
          questionType,
          options,
          correctAnswer,
          marks: marksPerQuestion
        };
      }) : undefined;
      
      // Generate results for completed exams
      const results = status === 'completed' && course && course.students ? 
        await Promise.all(
          course.students.map(async (studentId: string) => {
            const studentInfo = getStudentInfo(studentId);
            if (!studentInfo) return null;
            
            // Random marks between 30% and 100% of total marks
            const percentage = getRandomNumber(30, 100);
            const marks = Math.round((percentage / 100) * totalMarks);
            
            // Calculate grade based on percentage
            let grade: string;
            if (percentage >= 90) grade = 'A+';
            else if (percentage >= 85) grade = 'A';
            else if (percentage >= 80) grade = 'A-';
            else if (percentage >= 75) grade = 'B+';
            else if (percentage >= 70) grade = 'B';
            else if (percentage >= 65) grade = 'B-';
            else if (percentage >= 60) grade = 'C+';
            else if (percentage >= 55) grade = 'C';
            else if (percentage >= 50) grade = 'C-';
            else if (percentage >= 45) grade = 'D+';
            else if (percentage >= 40) grade = 'D';
            else grade = 'F';
            
            return {
              studentId,
              studentName: studentInfo.name,
              marks,
              percentage,
              grade,
              status: marks >= passingMarks ? 'pass' : 'fail',
              feedback: marks >= passingMarks 
                ? getRandomItem([
                    'Good work!', 
                    'Keep up the good work.', 
                    'Excellent performance!', 
                    'Well done.'
                  ]) 
                : getRandomItem([
                    'Need improvement.', 
                    'Please see me after class.', 
                    'Review the material again.', 
                    'Consider additional practice.'
                  ])
            };
          })
        ).then(results => results.filter(result => result !== null) as Exam['results']) 
        : undefined;
      
      return {
        id: getRandomId(),
        title: getRandomItem(examTitles),
        courseId: course?.id || '',
        courseName: course?.name || '',
        examDate,
        duration: getRandomItem([60, 90, 120, 180]),
        totalMarks,
        passingMarks,
        description: `This examination covers all material from ${course?.name || ''} curriculum. Students should review all class notes and readings.`,
        status,
        questions,
        results
      };
    })
  );
};

// Mock API functions
export const mockFetchExams = (
  params: {
    courseId?: string;
    studentId?: string;
    teacherId?: string;
    status?: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
    startDate?: Date;
    endDate?: Date;
  } = {}
): Promise<{ exams: Exam[]; pagination: { total: number } }> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      let exams = await generateExams(25);
      
      // Filter by courseId if provided
      if (params.courseId) {
        exams = exams.filter(exam => exam.courseId === params.courseId);
      }
      
      // Filter by status if provided
      if (params.status) {
        exams = exams.filter(exam => exam.status === params.status);
      }
      
      // Filter by date range if provided
      if (params.startDate && params.endDate) {
        exams = exams.filter(exam => 
          exam.examDate >= params.startDate! && 
          exam.examDate <= params.endDate!
        );
      }
      
      // Filter by studentId if provided (check if student is in results)
      if (params.studentId) {
        exams = exams.filter(exam => 
          exam.results?.some(result => result.studentId === params.studentId)
        );
      }
      
      // Sort exams by date (upcoming first, then past)
      exams.sort((a, b) => {
        // First sort by status
        const statusOrder = { scheduled: 0, ongoing: 1, completed: 2, cancelled: 3 };
        const statusDiff = statusOrder[a.status] - statusOrder[b.status];
        
        if (statusDiff !== 0) return statusDiff;
        
        // Then sort by date
        if (a.status === 'scheduled' || a.status === 'ongoing') {
          // Upcoming exams: sort by date ascending
          return a.examDate.getTime() - b.examDate.getTime();
        } else {
          // Past exams: sort by date descending
          return b.examDate.getTime() - a.examDate.getTime();
        }
      });
      
      resolve({
        exams,
        pagination: {
          total: exams.length
        }
      });
    }, 800);
  });
};

export const mockFetchExamById = (id: string): Promise<Exam | null> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const exams = await generateExams(25);
      const exam = exams.find(e => e.id === id);
      
      resolve(exam || null);
    }, 500);
  });
};

export const mockCreateExam = (examData: Partial<Exam>): Promise<Exam> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newExam: Exam = {
        id: getRandomId(),
        title: examData.title || 'New Exam',
        courseId: examData.courseId || '',
        courseName: examData.courseName || '',
        examDate: examData.examDate || new Date(),
        duration: examData.duration || 60,
        totalMarks: examData.totalMarks || 100,
        passingMarks: examData.passingMarks || 40,
        description: examData.description || '',
        status: examData.status || 'scheduled',
        questions: examData.questions || [],
        results: examData.results || []
      };
      
      resolve(newExam);
    }, 1000);
  });
};

export const mockUpdateExam = (id: string, examData: Partial<Exam>): Promise<Exam> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingExam = await mockFetchExamById(id);
      
      if (!existingExam) {
        throw new Error('Exam not found');
      }
      
      const updatedExam: Exam = {
        ...existingExam,
        ...examData,
        id // Ensure ID doesn't change
      };
      
      resolve(updatedExam);
    }, 800);
  });
};

export const mockSubmitExamResults = (
  examId: string,
  results: Exam['results']
): Promise<Exam> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingExam = await mockFetchExamById(examId);
      
      if (!existingExam) {
        throw new Error('Exam not found');
      }
      
      const updatedExam: Exam = {
        ...existingExam,
        results,
        status: 'completed'
      };
      
      resolve(updatedExam);
    }, 1000);
  });
}; 