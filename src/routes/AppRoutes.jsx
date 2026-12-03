import { Routes, Route, Navigate, Link } from 'react-router'

import StudentLayout from '../layouts/StudentLayout'
import ProtocolLayout from '../layouts/ProtocolLayout'
import AdminLayout from '../layouts/AdminLayout'

import ProtocolRoute from '../components/auth/ProtocolRoute'
import AdminRoute from '../components/auth/AdminRoute'
import ProtocolLogin from '../pages/protocol/ProtocolLogin'
import AdminLogin from '../pages/admin/AdminLogin'

import AdminDashboard from '../pages/admin/AdminDashboard'
import ServicesManagement from '../pages/admin/ServicesManagement'
import StudentsManagement from '../pages/admin/StudentsManagement'
import AttendanceRecords from '../pages/admin/AttendanceRecords'
import WorkersManagement from '../pages/admin/WorkersManagement'
import Reports from '../pages/admin/Reports'
import SystemSettings from '../pages/admin/SystemSettings'

import StudentDashboard from '../pages/student/StudentDashboard'
import AttendanceHistory from '../pages/student/AttendanceHistory'
import Services from '../pages/student/Services'
import StudentProfile from '../pages/student/StudentProfile'

import ProtocolDashboard from '../pages/protocol/ProtocolDashboard'
import TakeAttendance from '../pages/protocol/TakeAttendance'
import ProtocolHistory from '../pages/protocol/ProtocolHistory'

import Home from '../pages/Home'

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

      <Route path="/protocol/login" element={<ProtocolLogin />} />

      <Route element={<ProtocolRoute />}>
        <Route path="/protocol" element={<ProtocolLayout />}>
          <Route index element={<ProtocolDashboard />} />
          <Route path="attendance" element={<TakeAttendance />} />
          <Route path="history" element={<ProtocolHistory />} />
        </Route>
      </Route>

      {/* Temporary redirect for old worker links */}
      <Route
        path="/workers/*"
        element={<Navigate to="/protocol/login" replace />}
      />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<StudentsManagement />} />
          <Route path="attendance" element={<AttendanceRecords />} />
          <Route path="services" element={<ServicesManagement />} />
          <Route path="workers" element={<WorkersManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<SystemSettings />} />
        </Route>
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}
