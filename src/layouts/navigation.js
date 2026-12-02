
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardCheck,
  Users,
  UserRound,
  FileBarChart,
  Settings,
  History,
  ShieldCheck,
} from 'lucide-react'

export const studentNavigation = [
  { label: 'Dashboard', path: '/student', icon: LayoutDashboard },
  { label: 'Attendance History', path: '/student/history', icon: History },
  { label: 'Services', path: '/student/services', icon: CalendarDays },
  { label: 'My Profile', path: '/student/profile', icon: UserRound },
]

export const protocolNavigation = [
  { label: 'Dashboard', path: '/protocol', icon: LayoutDashboard },
  { label: 'Take Attendance', path: '/protocol/attendance', icon: ClipboardCheck },
  { label: 'Attendance History', path: '/protocol/history', icon: History },
]

export const adminNavigation = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'Students', path: '/admin/students', icon: Users },
  { label: 'Attendance', path: '/admin/attendance', icon: ClipboardCheck },
  { label: 'Chapel Services', path: '/admin/services', icon: CalendarDays },
  { label: 'Workers', path: '/admin/workers', icon: ShieldCheck },
  { label: 'Reports', path: '/admin/reports', icon: FileBarChart },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

