import {
  Report,
  getRandomId,
  getRandomItem,
  getRandomItems,
  getRandomNumber,
  getRandomDate,
  getRandomEthiopianPerson
} from './mockData';
import { UserRole } from '../types/auth';

// Generate report with Ethiopian context
export const generateReports = (count: number = 20): Report[] => {
  // Report types definition
  type ReportType = 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
  
  // Report titles with Ethiopian context
  const reportTitles: Record<ReportType, string[]> = {
    academic: [
      'Academic Performance Report',
      'Grade Distribution Analysis',
      'Student Achievement Summary',
      'Subject Performance Comparison',
      'Ethiopian National Exam Results',
      'Amharic Language Proficiency Report',
      'STEM Subjects Progress Analysis'
    ],
    attendance: [
      'Monthly Attendance Summary',
      'Quarterly Attendance Analysis',
      'Absenteeism Trend Report',
      'Attendance Improvement Strategy Results',
      'Punctuality Report',
      'Holiday Impact on Attendance'
    ],
    exam: [
      'Examination Results Summary',
      'Grade Level Assessment Report',
      'Comparative Exam Performance',
      'Ethiopian National Exam Preparation Report',
      'Subject-wise Exam Analysis',
      'Semester Test Results'
    ],
    financial: [
      'School Fee Collection Status',
      'Scholarship Distribution Report',
      'Budget Allocation Summary',
      'Financial Aid Impact Analysis',
      'Resource Utilization Report',
      'Educational Materials Expenditure'
    ],
    administrative: [
      'Teacher Performance Evaluation',
      'Staff Attendance Summary',
      'School Facility Utilization Report',
      'Curriculum Implementation Progress',
      'School Calendar Compliance Report',
      'Administrative Resource Allocation'
    ]
  };
  
  // Report descriptions
  const reportDescriptions: Record<ReportType, string[]> = {
    academic: [
      'Comprehensive analysis of student academic performance across all subjects and grades.',
      'Detailed breakdown of grade distribution with comparative analysis to previous terms.',
      'Summary of student achievements, awards, and recognitions throughout the academic year.',
      'Comparative analysis of performance across different subjects highlighting strengths and areas for improvement.',
      'Analysis of school performance in Ethiopian National Examinations with recommendations for improvement.'
    ],
    attendance: [
      'Monthly attendance patterns, highlighting trends and areas of concern.',
      'Quarterly analysis of attendance rates across different grades and sections.',
      'In-depth analysis of absenteeism causes and patterns with intervention recommendations.',
      'Results of attendance improvement strategies implemented during the last term.',
      'Analysis of punctuality patterns across different grades and days of the week.'
    ],
    exam: [
      'Comprehensive summary of examination results across all grades and subjects.',
      'Assessment of overall grade level performance in recent examinations.',
      'Comparative analysis of examination performance against previous terms and established benchmarks.',
      'Analysis of school readiness for upcoming Ethiopian National Examinations.',
      'Subject-wise examination performance highlighting strengths and weaknesses.'
    ],
    financial: [
      'Current status of school fee collections and outstanding payments.',
      'Distribution of scholarships and financial aid across different student categories.',
      'Summary of budget allocations and expenditures across different departments.',
      'Analysis of the impact of financial aid programs on student retention and performance.',
      'Report on the utilization of financial resources for educational programs.'
    ],
    administrative: [
      'Evaluation of teacher performance based on established criteria and student outcomes.',
      'Summary of staff attendance patterns and impact on school operations.',
      'Analysis of school facility utilization rates and recommendations for optimization.',
      'Progress report on curriculum implementation across different grades.',
      'Compliance report on school calendar execution and academic time management.'
    ]
  };
  
  // Ethiopian school year ranges
  const generateEthiopianSchoolYear = (): { startDate: Date; endDate: Date } => {
    const currentYear = new Date().getFullYear();
    
    // Ethiopian school year typically starts in September and ends in July
    const startMonth = 8; // September (0-indexed)
    const endMonth = 6;   // July (0-indexed)
    
    let startYear = currentYear;
    let endYear = currentYear + 1;
    
    // Adjust based on current month
    const currentMonth = new Date().getMonth();
    if (currentMonth < startMonth) {
      startYear = currentYear - 1;
      endYear = currentYear;
    }
    
    const startDate = new Date(startYear, startMonth, 1);
    const endDate = new Date(endYear, endMonth, 31);
    
    return { startDate, endDate };
  };
  
  // Generate random data for academic report
  const generateAcademicReportData = () => {
    const subjects = [
      'Amharic', 'English', 'Mathematics', 'Physics', 'Chemistry', 
      'Biology', 'History', 'Geography', 'Civics', 'ICT'
    ];
    
    const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
    
    return {
      overallPerformance: {
        averageScore: getRandomNumber(65, 85),
        passingRate: getRandomNumber(75, 95),
        topPerformers: getRandomNumber(10, 30),
        needImprovement: getRandomNumber(5, 20)
      },
      subjectPerformance: subjects.map(subject => ({
        subject,
        averageScore: getRandomNumber(60, 90),
        passingRate: getRandomNumber(70, 98),
        highestScore: getRandomNumber(90, 100),
        lowestScore: getRandomNumber(30, 60)
      })),
      gradePerformance: grades.map(grade => ({
        grade,
        averageScore: getRandomNumber(60, 85),
        passingRate: getRandomNumber(75, 95),
        studentCount: getRandomNumber(40, 120)
      })),
      trends: {
        improvingSubjects: getRandomItems(subjects, getRandomNumber(2, 4)),
        decliningSubjects: getRandomItems(subjects, getRandomNumber(1, 3)),
        steadySubjects: getRandomItems(subjects, getRandomNumber(3, 5))
      }
    };
  };
  
  // Generate random data for attendance report
  const generateAttendanceReportData = () => {
    return {
      overallAttendance: {
        averageRate: getRandomNumber(85, 95),
        totalStudents: getRandomNumber(300, 1000),
        perfectAttendance: getRandomNumber(50, 200),
        chronicAbsence: getRandomNumber(10, 50)
      },
      attendanceByGrade: {
        'Grade 9': getRandomNumber(80, 95),
        'Grade 10': getRandomNumber(82, 96),
        'Grade 11': getRandomNumber(84, 97),
        'Grade 12': getRandomNumber(85, 98)
      },
      attendanceByDay: {
        'Monday': getRandomNumber(85, 95),
        'Tuesday': getRandomNumber(87, 96),
        'Wednesday': getRandomNumber(86, 95),
        'Thursday': getRandomNumber(85, 94),
        'Friday': getRandomNumber(80, 90)
      },
      absenceReasons: {
        'Illness': getRandomNumber(40, 60),
        'Family Reasons': getRandomNumber(15, 30),
        'Transportation': getRandomNumber(5, 15),
        'Religious Holidays': getRandomNumber(5, 10),
        'Other': getRandomNumber(5, 15)
      }
    };
  };
  
  // Generate random data for exam report
  const generateExamReportData = () => {
    const subjects = [
      'Amharic', 'English', 'Mathematics', 'Physics', 'Chemistry', 
      'Biology', 'History', 'Geography', 'Civics', 'ICT'
    ];
    
    return {
      overallResults: {
        examsTaken: getRandomNumber(5, 15),
        averageScore: getRandomNumber(65, 85),
        passingRate: getRandomNumber(75, 95),
        distinction: getRandomNumber(10, 30),
        passed: getRandomNumber(200, 700),
        failed: getRandomNumber(10, 100)
      },
      resultsBySubject: subjects.map(subject => ({
        subject,
        averageScore: getRandomNumber(60, 90),
        passingRate: getRandomNumber(70, 98),
        distinction: getRandomNumber(5, 20),
        top10Percent: getRandomNumber(20, 40)
      })),
      gradeDistribution: {
        'A': getRandomNumber(5, 20),
        'B': getRandomNumber(20, 40),
        'C': getRandomNumber(30, 50),
        'D': getRandomNumber(10, 30),
        'F': getRandomNumber(5, 15)
      }
    };
  };
  
  // Generate random data for financial report
  const generateFinancialReportData = () => {
    return {
      feeCollection: {
        totalDue: getRandomNumber(1000000, 5000000),
        collected: getRandomNumber(800000, 4500000),
        outstanding: getRandomNumber(50000, 500000),
        collectionRate: getRandomNumber(80, 98)
      },
      scholarships: {
        totalAmount: getRandomNumber(500000, 2000000),
        recipients: getRandomNumber(50, 200),
        categories: {
          'Merit-based': getRandomNumber(20, 80),
          'Need-based': getRandomNumber(30, 100),
          'Sports': getRandomNumber(5, 20),
          'Special Talent': getRandomNumber(5, 15)
        }
      },
      expenditure: {
        'Educational Materials': getRandomNumber(200000, 800000),
        'Facility Maintenance': getRandomNumber(100000, 500000),
        'Staff Salaries': getRandomNumber(500000, 2000000),
        'Utilities': getRandomNumber(100000, 300000),
        'Student Activities': getRandomNumber(50000, 200000),
        'Other': getRandomNumber(50000, 200000)
      }
    };
  };
  
  // Generate random data for administrative report
  const generateAdministrativeReportData = () => {
    return {
      staffPerformance: {
        totalStaff: getRandomNumber(50, 200),
        outstandingPerformers: getRandomNumber(10, 40),
        satisfactoryPerformers: getRandomNumber(30, 150),
        needImprovement: getRandomNumber(5, 20)
      },
      facilityUtilization: {
        'Classrooms': getRandomNumber(75, 95),
        'Labs': getRandomNumber(60, 90),
        'Library': getRandomNumber(50, 85),
        'Sports Facilities': getRandomNumber(70, 90),
        'Computer Rooms': getRandomNumber(65, 95)
      },
      resourceAllocation: {
        'Teaching Staff': getRandomNumber(60, 75),
        'Support Staff': getRandomNumber(15, 25),
        'Administration': getRandomNumber(5, 15),
        'Maintenance': getRandomNumber(5, 10)
      },
      curriculumCoverage: {
        overallCompletion: getRandomNumber(85, 98),
        byGrade: {
          'Grade 9': getRandomNumber(80, 100),
          'Grade 10': getRandomNumber(85, 100),
          'Grade 11': getRandomNumber(82, 98),
          'Grade 12': getRandomNumber(80, 95)
        }
      }
    };
  };
  
  // Generate report data based on type
  const generateReportData = (type: ReportType) => {
    switch (type) {
      case 'academic':
        return generateAcademicReportData();
      case 'attendance':
        return generateAttendanceReportData();
      case 'exam':
        return generateExamReportData();
      case 'financial':
        return generateFinancialReportData();
      case 'administrative':
        return generateAdministrativeReportData();
      default:
        return {};
    }
  };
  
  return Array.from({ length: count }, () => {
    const reportTypes: ReportType[] = ['academic', 'attendance', 'exam', 'financial', 'administrative'];
    const type: ReportType = getRandomItem(reportTypes);
    const title: string = getRandomItem(reportTitles[type]);
    const description: string = getRandomItem(reportDescriptions[type]);
    
    // Generate a random date within the past year
    const now = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(now.getFullYear() - 1);
    
    const generatedDate = getRandomDate(oneYearAgo, now);
    
    // Get period for the report (e.g., school year, term, or month)
    const periodType = getRandomItem(['school_year', 'term', 'month', 'quarter']);
    let period: { startDate: Date; endDate: Date };
    
    if (periodType === 'school_year') {
      period = generateEthiopianSchoolYear();
    } else if (periodType === 'term') {
      const schoolYear = generateEthiopianSchoolYear();
      // Create a term within the school year
      const termStart = new Date(schoolYear.startDate);
      termStart.setMonth(termStart.getMonth() + getRandomNumber(0, 4));
      const termEnd = new Date(termStart);
      termEnd.setMonth(termEnd.getMonth() + 3); // Typical term is 3-4 months
      
      period = { startDate: termStart, endDate: termEnd };
    } else if (periodType === 'quarter') {
      // Create a quarterly period
      const quarterStart = new Date(generatedDate);
      quarterStart.setMonth(Math.floor(quarterStart.getMonth() / 3) * 3);
      quarterStart.setDate(1);
      const quarterEnd = new Date(quarterStart);
      quarterEnd.setMonth(quarterStart.getMonth() + 3);
      quarterEnd.setDate(0); // Last day of the month
      
      period = { startDate: quarterStart, endDate: quarterEnd };
    } else {
      // Monthly period
      const monthStart = new Date(generatedDate.getFullYear(), generatedDate.getMonth(), 1);
      const monthEnd = new Date(generatedDate.getFullYear(), generatedDate.getMonth() + 1, 0);
      
      period = { startDate: monthStart, endDate: monthEnd };
    }
    
    // Creator information
    const person = getRandomEthiopianPerson();
    let role: UserRole;
    
    // Assign appropriate role based on report type
    if (type === 'financial' || type === 'administrative') {
      role = getRandomItem([UserRole.ADMIN, UserRole.STAFF]);
    } else if (type === 'exam' || type === 'academic') {
      role = getRandomItem([UserRole.ADMIN, UserRole.TEACHER]);
    } else {
      role = getRandomItem([UserRole.ADMIN, UserRole.TEACHER, UserRole.STAFF]);
    }
    
    // Report status
    const status = getRandomItem(['draft', 'published', 'archived']) as 'draft' | 'published' | 'archived';
    
    return {
      id: getRandomId(),
      title,
      description,
      generatedDate,
      type,
      period,
      data: generateReportData(type),
      status,
      createdBy: {
        id: getRandomId(),
        name: `${person.firstName} ${person.lastName}`,
        role
      }
    };
  });
};

// Mock API functions
export const mockFetchReports = (
  params: {
    type?: 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
    status?: 'draft' | 'published' | 'archived';
    createdBy?: string;
    startDate?: Date;
    endDate?: Date;
  } = {}
): Promise<{ reports: Report[]; pagination: { total: number } }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let reports = generateReports(40);
      
      // Filter by type if provided
      if (params.type) {
        reports = reports.filter(report => report.type === params.type);
      }
      
      // Filter by status if provided
      if (params.status) {
        reports = reports.filter(report => report.status === params.status);
      }
      
      // Filter by creator if provided
      if (params.createdBy) {
        reports = reports.filter(report => report.createdBy.id === params.createdBy);
      }
      
      // Filter by date range if provided
      if (params.startDate && params.endDate) {
        reports = reports.filter(report => 
          report.generatedDate >= params.startDate! && 
          report.generatedDate <= params.endDate!
        );
      }
      
      // Sort reports by generation date (newest first)
      reports.sort((a, b) => b.generatedDate.getTime() - a.generatedDate.getTime());
      
      resolve({
        reports,
        pagination: {
          total: reports.length
        }
      });
    }, 800);
  });
};

export const mockFetchReportById = (id: string): Promise<Report | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const reports = generateReports(40);
      const report = reports.find(r => r.id === id);
      
      resolve(report || null);
    }, 500);
  });
};

export const mockCreateReport = (
  reportData: Partial<Report>
): Promise<Report> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      type ReportType = 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
      const reportTypes: ReportType[] = ['academic', 'attendance', 'exam', 'financial', 'administrative'];
      
      // Use type assertion to ensure type is always defined
      const type: ReportType = (reportData.type as ReportType) || getRandomItem(reportTypes);
      
      const newReport: Report = {
        id: getRandomId(),
        title: reportData.title || `New ${type.charAt(0).toUpperCase() + type.slice(1)} Report`,
        description: reportData.description || `This is a new ${type} report.`,
        generatedDate: new Date(),
        type,
        period: reportData.period || {
          startDate: new Date(new Date().setMonth(new Date().getMonth() - 1)),
          endDate: new Date()
        },
        data: reportData.data || {},
        status: reportData.status || 'draft',
        createdBy: reportData.createdBy || {
          id: getRandomId(),
          name: 'Current User',
          role: UserRole.ADMIN
        }
      };
      
      resolve(newReport);
    }, 1200);
  });
};

export const mockUpdateReport = (
  id: string,
  reportData: Partial<Report>
): Promise<Report> => {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const existingReport = await mockFetchReportById(id);
      
      if (!existingReport) {
        throw new Error('Report not found');
      }
      
      const updatedReport: Report = {
        ...existingReport,
        ...reportData,
        id // Ensure ID doesn't change
      };
      
      resolve(updatedReport);
    }, 800);
  });
}; 