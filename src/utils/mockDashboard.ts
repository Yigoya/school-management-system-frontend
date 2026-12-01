import { 
  getRandomItem, 
  getRandomItems, 
  getRandomNumber, 
  getRandomDate,
  getRandomId,
  getRandomEthiopianPerson,
  DashboardStats
} from './mockData';
import { Notification } from '../types/dashboard';
import { UserRole } from '../types/auth';

// Generate random dashboard statistics for admin
export const generateAdminDashboardStats = (): DashboardStats => {
  const totalStudents = getRandomNumber(500, 1500);
  const activeStudents = totalStudents - getRandomNumber(0, 100);
  const newStudentsThisMonth = getRandomNumber(10, 50);
  
  const maleStudents = Math.floor(totalStudents * (getRandomNumber(40, 60) / 100));
  const femaleStudents = totalStudents - maleStudents;
  
  const totalTeachers = getRandomNumber(30, 100);
  const activeTeachers = totalTeachers - getRandomNumber(0, 10);
  const newTeachersThisMonth = getRandomNumber(1, 5);
  
  const maleTeachers = Math.floor(totalTeachers * (getRandomNumber(40, 60) / 100));
  const femaleTeachers = totalTeachers - maleTeachers;
  
  const totalCourses = getRandomNumber(50, 200);
  const activeCourses = totalCourses - getRandomNumber(0, 20);
  
  const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  const gradeDistribution: Record<string, number> = {};
  let remainingStudents = totalStudents;
  
  grades.forEach((grade, index) => {
    if (index === grades.length - 1) {
      gradeDistribution[grade] = remainingStudents;
    } else {
      const count = Math.floor(totalStudents / grades.length) + getRandomNumber(-20, 20);
      gradeDistribution[grade] = count;
      remainingStudents -= count;
    }
  });
  
  const recentActivities = Array.from({ length: 10 }, () => {
    const activityTypes = [
      'New student enrollment',
      'Course updated',
      'Exam scheduled',
      'Attendance recorded',
      'Document uploaded',
      'Grade published',
      'System update',
      'Teacher assigned',
      'Parent meeting scheduled',
      'Report generated'
    ];
    
    const person = getRandomEthiopianPerson();
    
    return {
      id: getRandomId(),
      type: getRandomItem(activityTypes),
      description: `${getRandomItem(activityTypes)} by ${person.firstName} ${person.lastName}`,
      date: getRandomDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), new Date()),
      user: {
        id: getRandomId(),
        name: `${person.firstName} ${person.lastName}`,
        role: getRandomItem(Object.values(UserRole))
      }
    };
  });
  
  const popularCourses = [
    { id: '1', name: 'Amharic Language and Literature', enrollmentCount: getRandomNumber(30, 100) },
    { id: '2', name: 'Mathematics', enrollmentCount: getRandomNumber(30, 100) },
    { id: '3', name: 'Ethiopian History', enrollmentCount: getRandomNumber(30, 100) },
    { id: '4', name: 'Physics', enrollmentCount: getRandomNumber(30, 100) },
    { id: '5', name: 'English Language', enrollmentCount: getRandomNumber(30, 100) },
  ].sort((a, b) => b.enrollmentCount - a.enrollmentCount);
  
  return {
    students: {
      total: totalStudents,
      active: activeStudents,
      newThisMonth: newStudentsThisMonth,
      byGender: {
        male: maleStudents,
        female: femaleStudents
      },
      byGrade: gradeDistribution
    },
    teachers: {
      total: totalTeachers,
      active: activeTeachers,
      newThisMonth: newTeachersThisMonth,
      byGender: {
        male: maleTeachers,
        female: femaleTeachers
      }
    },
    courses: {
      total: totalCourses,
      active: activeCourses,
      mostPopular: popularCourses
    },
    attendance: {
      averageRate: getRandomNumber(85, 98),
      byDay: {
        'Monday': getRandomNumber(85, 98),
        'Tuesday': getRandomNumber(85, 98),
        'Wednesday': getRandomNumber(85, 98),
        'Thursday': getRandomNumber(85, 98),
        'Friday': getRandomNumber(85, 98)
      },
      byGrade: Object.fromEntries(grades.map(grade => [grade, getRandomNumber(85, 98)]))
    },
    exams: {
      scheduled: getRandomNumber(5, 15),
      completed: getRandomNumber(10, 30),
      averageScore: getRandomNumber(65, 85),
      passingRate: getRandomNumber(70, 95)
    },
    recentActivities
  };
};

// Generate teacher dashboard stats
export const generateTeacherDashboardStats = (teacherId: string = '1'): Partial<DashboardStats> => {
  const teacherCourses = getRandomNumber(3, 6);
  const totalStudents = getRandomNumber(120, 250);
  
  return {
    students: {
      total: totalStudents,
      active: totalStudents - getRandomNumber(0, 10),
      newThisMonth: getRandomNumber(2, 8),
      byGender: {
        male: Math.floor(totalStudents * (getRandomNumber(40, 60) / 100)),
        female: Math.floor(totalStudents * (getRandomNumber(40, 60) / 100))
      },
      byGrade: {
        'Grade 9': getRandomNumber(20, 60),
        'Grade 10': getRandomNumber(20, 60),
        'Grade 11': getRandomNumber(20, 60),
        'Grade 12': getRandomNumber(20, 60)
      }
    },
    courses: {
      total: teacherCourses,
      active: teacherCourses,
      mostPopular: Array.from({ length: teacherCourses }, (_, i) => ({
        id: (i + 1).toString(),
        name: getRandomItem([
          'Amharic Language and Literature', 
          'Ethiopian History', 
          'Mathematics', 
          'Physics', 
          'Chemistry', 
          'Biology', 
          'English Language',
          'Civic Education',
          'Geography',
          'Information Technology'
        ]),
        enrollmentCount: getRandomNumber(20, 40)
      })).sort((a, b) => b.enrollmentCount - a.enrollmentCount)
    },
    attendance: {
      averageRate: getRandomNumber(85, 98),
      byDay: {
        'Monday': getRandomNumber(85, 98),
        'Tuesday': getRandomNumber(85, 98),
        'Wednesday': getRandomNumber(85, 98),
        'Thursday': getRandomNumber(85, 98),
        'Friday': getRandomNumber(85, 98)
      },
      byGrade: {
        'Grade 9': getRandomNumber(85, 98),
        'Grade 10': getRandomNumber(85, 98),
        'Grade 11': getRandomNumber(85, 98),
        'Grade 12': getRandomNumber(85, 98)
      }
    },
    exams: {
      scheduled: getRandomNumber(2, 5),
      completed: getRandomNumber(3, 8),
      averageScore: getRandomNumber(65, 85),
      passingRate: getRandomNumber(70, 95)
    },
    recentActivities: Array.from({ length: 6 }, () => {
      const activityTypes = [
        'Course material updated',
        'Attendance recorded',
        'Exam scheduled',
        'Grades published',
        'Assignment posted',
        'Student counseling session'
      ];
      
      const person = getRandomEthiopianPerson();
      
      return {
        id: getRandomId(),
        type: getRandomItem(activityTypes),
        description: `${getRandomItem(activityTypes)} for ${getRandomItem(['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'])}`,
        date: getRandomDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), new Date()),
        user: {
          id: teacherId,
          name: `${person.firstName} ${person.lastName}`,
          role: UserRole.TEACHER
        }
      };
    })
  };
};

// Generate student dashboard stats
export const generateStudentDashboardStats = (studentId: string = '1'): Partial<DashboardStats> => {
  const studentCourses = getRandomNumber(6, 8);
  
  return {
    courses: {
      total: studentCourses,
      active: studentCourses,
      mostPopular: []
    },
    attendance: {
      averageRate: getRandomNumber(85, 98),
      byDay: {
        'Monday': getRandomNumber(85, 100),
        'Tuesday': getRandomNumber(85, 100),
        'Wednesday': getRandomNumber(85, 100),
        'Thursday': getRandomNumber(85, 100),
        'Friday': getRandomNumber(85, 100)
      },
      byGrade: {}
    },
    exams: {
      scheduled: getRandomNumber(1, 4),
      completed: getRandomNumber(2, 6),
      averageScore: getRandomNumber(65, 95),
      passingRate: getRandomNumber(70, 100)
    },
    recentActivities: Array.from({ length: 5 }, () => {
      const activityTypes = [
        'Assignment submitted',
        'Exam taken',
        'Course enrolled',
        'Document downloaded',
        'Grade received',
        'Attendance recorded'
      ];
      
      const courses = [
        'Amharic Language and Literature',
        'Mathematics',
        'Ethiopian History',
        'Physics',
        'English Language',
        'Chemistry',
        'Biology',
        'Civic Education'
      ];
      
      return {
        id: getRandomId(),
        type: getRandomItem(activityTypes),
        description: `${getRandomItem(activityTypes)} for ${getRandomItem(courses)}`,
        date: getRandomDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), new Date()),
        user: {
          id: studentId,
          name: 'Self',
          role: UserRole.STUDENT
        }
      };
    })
  };
};

// Generate notifications
export const generateNotifications = (count: number = 10): Notification[] => {
  return Array.from({ length: count }, (_, index) => {
    const titles = [
      'New Announcement',
      'Exam Reminder',
      'Grade Published',
      'Assignment Due',
      'Course Update',
      'Parent Meeting',
      'School Event',
      'Document Required',
      'Schedule Change',
      'Payment Reminder'
    ];

    const messages = [
      'The school will be closed on September 11 for Ethiopian New Year celebrations.',
      'Mid-term exams will begin next week. Please prepare accordingly.',
      'Your grades for the recent assessment have been published.',
      'Don\'t forget to submit your assignment by tomorrow.',
      'New course materials have been uploaded.',
      'Parent-teacher meeting scheduled for next Friday.',
      'Annual school sports day is scheduled for next month.',
      'Please submit your updated ID card photo by this week.',
      'Timetable changes effective from next Monday.',
      'Reminder: School fee payment due by end of this month.'
    ];

    const isRead = index > 3; // First 4 notifications are unread
    
    // Match the type from the dashboard.ts interface: Notification['type']
    const notificationTypes: Array<'GRADE' | 'ASSIGNMENT' | 'ATTENDANCE' | 'SYSTEM' | 'COURSE'> = 
      ['GRADE', 'ASSIGNMENT', 'ATTENDANCE', 'SYSTEM', 'COURSE'];
    
    return {
      id: (index + 1).toString(),
      title: getRandomItem(titles),
      message: getRandomItem(messages),
      type: getRandomItem(notificationTypes),
      createdAt: getRandomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date()).toISOString(),
      isRead,
      relatedId: getRandomNumber(1, 5) > 3 ? '123' : undefined,
      relatedType: getRandomNumber(1, 5) > 3 ? 'COURSE' : undefined
    };
  });
};

// Mock API functions
export const mockFetchDashboardData = (role: UserRole, id?: string): Promise<Partial<DashboardStats>> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      switch (role) {
        case UserRole.ADMIN:
        case UserRole.STAFF:
          resolve(generateAdminDashboardStats());
          break;
        case UserRole.TEACHER:
          resolve(generateTeacherDashboardStats(id));
          break;
        case UserRole.STUDENT:
          resolve(generateStudentDashboardStats(id));
          break;
        default:
          resolve({});
      }
    }, 800);
  });
};

export const mockFetchNotifications = (
  params: { isRead?: boolean; limit?: number; page?: number } = {}
): Promise<{ notifications: Notification[]; pagination: { total: number; unread: number; totalPages?: number } }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allNotifications = generateNotifications(20);
      let filteredNotifications = allNotifications;
      
      if (params.isRead !== undefined) {
        filteredNotifications = allNotifications.filter(n => n.isRead === params.isRead);
      }
      
      const limit = params.limit || 10;
      const page = params.page || 1;
      const start = (page - 1) * limit;
      const end = start + limit;
      
      const paginatedNotifications = filteredNotifications.slice(start, end);
      const unreadCount = allNotifications.filter(n => !n.isRead).length;
      const totalPages = Math.ceil(filteredNotifications.length / limit);
      
      resolve({
        notifications: paginatedNotifications,
        pagination: {
          total: filteredNotifications.length,
          unread: unreadCount,
          totalPages
        }
      });
    }, 500);
  });
}; 