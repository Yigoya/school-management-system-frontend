import React from 'react';
import { Route } from 'react-router-dom';

import AttendanceList from '../features/attendance/AttendanceList';
import RecordAttendance from '../features/attendance/RecordAttendance';
import AttendanceDetail from '../features/attendance/AttendanceDetail';
import EditAttendance from '../features/attendance/EditAttendance';
import AttendanceReports from '../features/attendance/AttendanceReports';

const AttendanceRoutes = (
  <Route path="attendance">
    <Route index element={<AttendanceList />} />
    <Route path="record" element={<RecordAttendance />} />
    <Route path=":id" element={<AttendanceDetail />} />
    <Route path=":id/edit" element={<EditAttendance />} />
    <Route path="reports" element={<AttendanceReports />} />
  </Route>
);

export default AttendanceRoutes; 