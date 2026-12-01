import { FC } from 'react';
import { StudentCourse, TeacherCourse } from '../../../types/dashboard';
import { format } from 'date-fns';
import CircularProgress from './CircularProgress';

interface CourseCardProps {
  course: StudentCourse | TeacherCourse;
  isTeacherCourse?: boolean;
  onClick?: () => void;
}

const CourseCard: FC<CourseCardProps> = ({
  course,
  isTeacherCourse = false,
  onClick,
}) => {
  // Type guard to check if the course is a TeacherCourse
  const isTeacher = (course: StudentCourse | TeacherCourse): course is TeacherCourse => {
    return 'studentsCount' in course;
  };

  // Format the next session date
  const formatNextSession = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, 'EEEE, MMMM d, yyyy h:mm a');
  };

  // Get background color based on course code
  const getBgColor = () => {
    const codePrefix = course.code.split('-')[0].toLowerCase();
    
    switch (codePrefix) {
      case 'math':
        return 'bg-blue-700';
      case 'eng':
        return 'bg-purple-700';
      case 'sci':
        return 'bg-green-700';
      case 'his':
        return 'bg-amber-700';
      case 'art':
        return 'bg-pink-700';
      case 'cs':
        return 'bg-indigo-700';
      case 'phy':
        return 'bg-red-700';
      default:
        return 'bg-gray-700';
    }
  };

  const nextSession = new Date(course.nextSession);
  const isUpcoming = nextSession.getTime() - new Date().getTime() < 24 * 60 * 60 * 1000; // Within 24 hours

  return (
    <div 
      className="rounded-xl overflow-hidden shadow-sm bg-white hover:shadow-md transition-shadow cursor-pointer" 
      onClick={onClick}
    >
      <div className={`${getBgColor()} px-6 py-6 text-white`}>
        <div className="flex justify-between items-start">
          <div>
            <span className="text-sm font-medium text-white text-opacity-80">{course.code}</span>
            <h3 className="text-xl font-bold mt-1">{course.name}</h3>
          </div>
          
          {isTeacher(course) ? (
            <div className="flex items-center space-x-1 bg-white bg-opacity-20 rounded-lg px-3 py-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
              <span>{course.studentsCount}</span>
            </div>
          ) : (
            <CircularProgress 
              value={('progress' in course) ? course.progress : 0} 
              size={60} 
              strokeWidth={6}
              color="#ffffff"
              backgroundColor="rgba(255,255,255,0.2)"
              label={
                <span className="text-lg font-bold text-white">{('progress' in course) ? course.progress : 0}%</span>
              }
            />
          )}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between">
          {isTeacher(course) ? (
            <>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Attendance</p>
                <p className="text-lg font-semibold">{course.attendanceRate}%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Avg. Grade</p>
                <p className="text-lg font-semibold">{course.averageGrade}</p>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Grade</p>
                <p className="text-lg font-semibold">{('grade' in course) ? course.grade : 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Status</p>
                <p className="text-lg font-semibold">
                  {('progress' in course) && course.progress === 100 ? 'Completed' : 'In Progress'}
                </p>
              </div>
            </>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 uppercase font-medium">Next Session</p>
          <p className={`text-sm font-medium ${isUpcoming ? 'text-red-600' : 'text-gray-700'}`}>
            {formatNextSession(course.nextSession)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseCard; 