
import { Routes, Route, Navigate, Link } from 'react-router'

import StudentLayout from '../layouts/StudentLayout'
import ProtocolLayout from '../layouts/ProtocolLayout'
import AdminLayout from '../layouts/AdminLayout'

import AdminDashboard from '../pages/admin/AdminDashboard'
import StudentDashboard from '../pages/student/StudentDashboard'
import Home from '../pages/Home'

import AttendanceHistory from '../pages/student/AttendanceHistory'
import Services from '../pages/student/Services'
import StudentProfile from '../pages/student/StudentProfile'

import ProtocolDashboard from '../pages/protocol/ProtocolDashboard'
import TakeAttendance from '../pages/protocol/TakeAttendance'
import ComingSoon from '../components/shared/ComingSoon'

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-bold text-brand-700">404</h1>
      <p className="mt-3 text-muted">Page not found.</p>
      <Link to="/" className="mt-5 font-semibold text-brand-700 hover:underline">
        Return home
      </Link>
    </main>
  )
}

function Placeholder({ title }) {
  return (
    <ComingSoon
      title={title}
      description={`Manage and view your ${title.toLowerCase()} information.`}
    />
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="history" element={<AttendanceHistory />} />
        <Route path="services" element={<Services />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>

     <Route path="/protocol" element={<ProtocolLayout />}>
  <Route index element={<ProtocolDashboard />} />
  <Route path="attendance" element={<TakeAttendance />} />
  <Route path="history" element={<Placeholder title="Attendance Session History" />} />
</Route>
      {/* Temporary redirect for old worker links */}
      <Route path="/workers/*" element={<Navigate to="/protocol" replace />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<Placeholder title="Students Management" />} />
        <Route path="attendance" element={<Placeholder title="Attendance Records" />} />
        <Route path="services" element={<Placeholder title="Chapel Services" />} />
        <Route path="workers" element={<Placeholder title="Workers Management" />} />
        <Route path="reports" element={<Placeholder title="Reports and Analytics" />} />
        <Route path="settings" element={<Placeholder title="System Settings" />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

