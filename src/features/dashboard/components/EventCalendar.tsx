import { FC } from 'react';
import { Event } from '../../../types/dashboard';
import { format } from 'date-fns';
import DashboardCard from './DashboardCard';

interface EventCalendarProps {
  events: Event[];
  title?: string;
  maxItems?: number;
  className?: string;
  loading?: boolean;
}

const EventCalendar: FC<EventCalendarProps> = ({
  events,
  title = 'Upcoming Events',
  maxItems = 5,
  className = '',
  loading = false,
}) => {
  const displayedEvents = maxItems ? events.slice(0, maxItems) : events;

  // Sort events by start date
  const sortedEvents = [...displayedEvents].sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  const getEventIcon = (type: Event['type']) => {
    switch (type) {
      case 'EXAM_PERIOD':
        return (
          <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
        );
      case 'MEETING':
        return (
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        );
      case 'CLASS':
        return (
          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
            </svg>
          </div>
        );
      case 'ASSIGNMENT_DUE':
        return (
          <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 4a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H5zm-1 9v-1h5v2H5a1 1 0 01-1-1zm7 1h4a1 1 0 001-1v-1h-5v2zm0-4h5V8h-5v2zM9 8H4v2h5V8z" clipRule="evenodd" />
            </svg>
          </div>
        );
      case 'HOLIDAY':
        return (
          <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          </div>
        );
    }
  };

  const formatEventTime = (event: Event) => {
    const startDate = new Date(event.startDate);
    let dateStr = format(startDate, 'EEEE, MMMM d');
    
    // Add time if it's not a whole day event (assume whole day if hours and minutes are 0)
    if (startDate.getHours() !== 0 || startDate.getMinutes() !== 0) {
      dateStr += ` at ${format(startDate, 'h:mm a')}`;
    }
    
    // Add end date/time if exists and different from start date
    if (event.endDate) {
      const endDate = new Date(event.endDate);
      
      // Check if it's the same day
      if (format(startDate, 'yyyy-MM-dd') !== format(endDate, 'yyyy-MM-dd')) {
        dateStr += ` - ${format(endDate, 'EEEE, MMMM d')}`;
      } else if (endDate.getHours() !== 0 || endDate.getMinutes() !== 0) {
        // If same day but different time
        dateStr += ` - ${format(endDate, 'h:mm a')}`;
      }
    }
    
    return dateStr;
  };

  const viewAllButton = events.length > maxItems && (
    <button className="text-blue-700 hover:text-blue-900 text-sm font-medium">
      View All
    </button>
  );

  return (
    <DashboardCard 
      title={title} 
      className={className} 
      headerRight={viewAllButton}
    >
      {loading ? (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-700"></div>
        </div>
      ) : sortedEvents.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No upcoming events</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedEvents.map((event) => (
            <div key={event.id} className="flex">
              <div className="mr-4 flex-shrink-0">
                {getEventIcon(event.type)}
              </div>
              <div className="flex-1">
                <h4 className="text-base font-medium text-gray-900">{event.title}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {formatEventTime(event)}
                </p>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    event.type === 'EXAM_PERIOD' ? 'bg-red-100 text-red-800' :
                    event.type === 'MEETING' ? 'bg-blue-100 text-blue-800' :
                    event.type === 'CLASS' ? 'bg-green-100 text-green-800' :
                    event.type === 'ASSIGNMENT_DUE' ? 'bg-amber-100 text-amber-800' :
                    event.type === 'HOLIDAY' ? 'bg-purple-100 text-purple-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.type.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
};

export default EventCalendar; 