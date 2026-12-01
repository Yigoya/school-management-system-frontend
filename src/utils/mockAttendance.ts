import {
  Attendance,
  getRandomId,
  getRandomItem,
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

// Generate attendance status with weighted randomization
const generateAttendanceStatus = (): 'present' | 'absent' | 'late' | 'excused' => {
  const random = Math.random() * 100;
  if (random < 85) return 'present'; // 85% chance of present
  if (random < 93) return 'late';    // 8% chance of late
  if (random < 98) return 'excused'; // 5% chance of excused
  return 'absent';                   // 2% chance of absent
};

// Generate attendance records for a specific date and course
const generateAttendanceForDateAndCourse = (
  date: Date,
  courseId: string,
  courseName: string,
  teacherId: string,
  studentIds: string[]
): Attendance => {
  const records = studentIds.map(studentId => {
    const studentInfo = getStudentInfo(studentId);
    if (!studentInfo) {
      console.warn(`Student with ID ${studentId} not found`);
      return null;
    }
    
    const status = generateAttendanceStatus();
    let remark;
    
    if (status === 'excused') {
      const excuseReasons = [
        'Medical appointment',
        'Family emergency',
        'Religious holiday',
        'Participation in school event',
        'Government office appointment',
        'Transportation issue',
        'Cultural celebration'
      ];
      remark = getRandomItem(excuseReasons);
    } else if (status === 'late') {
      const lateReasons = [
        'Public transport delay',
        'Traffic congestion',
        'Power outage at home',
        'Family responsibility',
        'Heavy rain'
      ];
      remark = getRandomItem(lateReasons);
    }
    
    return {
      studentId,
      studentName: studentInfo.name,
      status,
      remark
    };
  }).filter(record => record !== null) as {
    studentId: string;
    studentName: string;
    status: 'present' | 'absent' | 'late' | 'excused';
    remark?: string;
  }[];
  
  return {
    id: getRandomId(),
    date,
    courseId,
    courseName,
    teacherId,
    records
  };
};

// Generate a sequence of dates (excluding weekends)
const generateSchoolDates = (startDate: Date, count: number): Date[] => {
  const dates: Date[] = [];
  const currentDate = new Date(startDate);
  
  while (dates.length < count) {
    const dayOfWeek = currentDate.getDay();
    
    // Skip weekends (0 = Sunday, 6 = Saturday)
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      dates.push(new Date(currentDate));
    }
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return dates;
};

// Generate attendance records for a specific time period
export const generateAttendanceRecordsForPeriod = async (
  startDate: Date,
  endDate: Date,
  courseId?: string
): Promise<Attendance[]> => {
  // Get courses data
  const coursesResponse = await mockFetchCourses({ active: true });
  const courses = coursesResponse.courses;
  
  // Filter courses if courseId is provided
  const filteredCourses = courseId
    ? courses.filter(course => course.id === courseId)
    : courses;
  
  if (filteredCourses.length === 0) {
    return [];
  }
  
  const attendanceRecords: Attendance[] = [];
  
  // Calculate the number of school days in the period
  const daysDiff = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const schoolDays = Math.min(daysDiff, 60); // Limit to 60 days to avoid generating too much data
  
  // Generate dates for the period (excluding weekends)
  const dates = generateSchoolDates(startDate, schoolDays);
  
  // Generate attendance records for each course on each date
  for (const course of filteredCourses) {
    // Not all courses have attendance on every day
    const courseScheduleDays = course.schedule.map(s => s.day);
    
    dates.forEach(date => {
      const dayName = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
      ][date.getDay()];
      
      // Only generate attendance if course is scheduled on this day
      if (courseScheduleDays.includes(dayName)) {
        attendanceRecords.push(generateAttendanceForDateAndCourse(
          date,
          course.id,
          course.name,
          course.teacherId,
          course.students
        ));
      }
    });
  }
  
  return attendanceRecords;
};

// Generate student attendance summary
export const generateStudentAttendanceSummary = (studentId: string) => {
  const courseCount = getRandomNumber(5, 8);
  const courses = Array.from({ length: courseCount }, (_, i) => ({
    id: (i + 1).toString(),
    name: `Course ${i + 1}`,
    totalClasses: getRandomNumber(30, 50),
    present: 0,
    absent: 0,
    late: 0,
    excused: 0
  }));
  
  // Calculate attendance stats for each course
  courses.forEach(course => {
    const presentPercentage = getRandomNumber(85, 98);
    const latePercentage = getRandomNumber(1, 8);
    const excusedPercentage = getRandomNumber(1, 5);
    
    course.present = Math.floor(course.totalClasses * (presentPercentage / 100));
    course.late = Math.floor(course.totalClasses * (latePercentage / 100));
    course.excused = Math.floor(course.totalClasses * (excusedPercentage / 100));
    
    // Ensure the total doesn't exceed totalClasses
    const total = course.present + course.late + course.excused;
    if (total > course.totalClasses) {
      course.present -= (total - course.totalClasses);
    } else {
      course.absent = course.totalClasses - total;
    }
  });
  
  return {
    studentId,
    courses,
    overallAttendance: {
      present: courses.reduce((sum, course) => sum + course.present, 0),
      absent: courses.reduce((sum, course) => sum + course.absent, 0),
      late: courses.reduce((sum, course) => sum + course.late, 0),
      excused: courses.reduce((sum, course) => sum + course.excused, 0),
      total: courses.reduce((sum, course) => sum + course.totalClasses, 0)
    }
  };
};

// Mock API functions
export const mockFetchAttendance = (
  params: {
    courseId?: string;
    studentId?: string;
    teacherId?: string;
    startDate?: Date;
    endDate?: Date;
  } = {}
): Promise<{ attendanceRecords: Attendance[]; pagination: { total: number } }> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      // Default dates if not provided
      const today = new Date();
      const startDate = params.startDate || new Date(today.getFullYear(), today.getMonth(), 1);
      const endDate = params.endDate || today;
      
      let attendanceRecords = await generateAttendanceRecordsForPeriod(
        startDate,
        endDate,
        params.courseId
      );
      
      // Filter by studentId if provided
      if (params.studentId) {
        attendanceRecords = attendanceRecords.map(record => ({
          ...record,
          records: record.records.filter(r => r.studentId === params.studentId)
        })).filter(record => record.records.length > 0);
      }
      
      // Filter by teacherId if provided
      if (params.teacherId) {
        attendanceRecords = attendanceRecords.filter(record => record.teacherId === params.teacherId);
      }
      
      resolve({
        attendanceRecords,
        pagination: {
          total: attendanceRecords.length
        }
      });
    }, 800);
  });
};

export const mockFetchAttendanceById = (id: string): Promise<Attendance | null> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const today = new Date();
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      
      const attendanceRecords = await generateAttendanceRecordsForPeriod(startOfMonth, today);
      const record = attendanceRecords.find(r => r.id === id);
      
      resolve(record || null);
    }, 500);
  });
};

export const mockRecordAttendance = (
  attendanceData: Partial<Attendance>
): Promise<Attendance> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newAttendance: Attendance = {
        id: attendanceData.id || getRandomId(),
        date: attendanceData.date || new Date(),
        courseId: attendanceData.courseId || '',
        courseName: attendanceData.courseName || '',
        teacherId: attendanceData.teacherId || '',
        records: attendanceData.records || []
      };
      
      resolve(newAttendance);
    }, 1000);
  });
};

export const mockUpdateAttendance = (
  id: string,
  attendanceData: Partial<Attendance>
): Promise<Attendance> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingRecord = await mockFetchAttendanceById(id);
      
      if (!existingRecord) {
        throw new Error('Attendance record not found');
      }
      
      const updatedAttendance: Attendance = {
        ...existingRecord,
        ...attendanceData,
        id // Ensure ID doesn't change
      };
      
      resolve(updatedAttendance);
    }, 800);
  });
};

export const mockBatchRecordAttendance = (
  data: {
    date: string;
    courseId: string;
    attendances: {
      studentId: string;
      status: string;
      notes?: string;
    }[];
  }
): Promise<Attendance[]> => {
  return new Promise((resolve) => {
    setTimeout(async () => {
      // Get course info
      const coursesResponse = await mockFetchCourses({ active: true });
      const course = coursesResponse.courses.find(c => c.id === data.courseId);
      
      if (!course) {
        throw new Error(`Course with ID ${data.courseId} not found`);
      }
      
      // Create attendance record
      const newAttendance: Attendance = {
        id: getRandomId(),
        date: new Date(data.date),
        courseId: data.courseId,
        courseName: course.name,
        teacherId: course.teacherId,
        records: data.attendances.map(attendance => {
          const studentInfo = getStudentInfo(attendance.studentId);
          return {
            studentId: attendance.studentId,
            studentName: studentInfo?.name || `Student ${attendance.studentId}`,
            status: attendance.status.toLowerCase() as 'present' | 'absent' | 'late' | 'excused',
            remark: attendance.notes
          };
        })
      };
      
      resolve([newAttendance]);
    }, 1200);
  });
};

export const mockGenerateAttendanceReport = (
  params: {
    courseId?: string;
    studentId?: string;
    startDate?: Date;
    endDate?: Date;
  } = {}
): Promise<any> => {
  return new Promise(async (resolve) => {
    setTimeout(() => {
      // For individual student report
      if (params.studentId) {
        resolve(generateStudentAttendanceSummary(params.studentId));
        return;
      }
      
      // For class/course report
      const report = {
        courseId: params.courseId,
        period: {
          startDate: params.startDate || new Date(new Date().setDate(1)), // First day of current month
          endDate: params.endDate || new Date()
        },
        summary: {
          totalStudents: getRandomNumber(25, 40),
          averageAttendance: getRandomNumber(85, 98),
          attendanceByDay: {
            'Monday': getRandomNumber(85, 98),
            'Tuesday': getRandomNumber(85, 98),
            'Wednesday': getRandomNumber(85, 98),
            'Thursday': getRandomNumber(85, 98),
            'Friday': getRandomNumber(85, 98)
          },
          studentRecords: Array.from({ length: getRandomNumber(25, 40) }, (_, i) => {
            const totalClasses = getRandomNumber(30, 50);
            const presentPercentage = getRandomNumber(70, 100);
            const present = Math.floor(totalClasses * (presentPercentage / 100));
            
            return {
              studentId: (i + 1).toString(),
              studentName: `Student ${i + 1}`,
              attendance: {
                present,
                absent: totalClasses - present,
                percentage: Math.round(present / totalClasses * 100)
              }
            };
          })
        }
      };
      
      resolve(report);
    }, 1200);
  });
}; 