import { useEffect, useMemo, useState } from 'react'

import {
  Search,
  Plus,
  Pencil,
  UserRound,
  Users,
  X,
  UserCheck,
  UserX,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

import {
  getAdminStudents,
  saveAdminStudents,
} from '../../data/adminStudentData'

const emptyForm = {
  fullName: '',
  matricNumber: '',
  department: '',
  faculty: '',
  level: '100',
  status: 'Active',
}

const levels = ['100', '200', '300', '400', '500']

function StudentForm({ student, onClose, onSave, students }) {
  const [form, setForm] = useState(student || emptyForm)
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const duplicate = students.some(
      (item) =>
        item.matricNumber.toLowerCase() ===
          form.matricNumber.trim().toLowerCase() &&
        item.id !== student?.id,
    )

    if (duplicate) {
      setError('A student with this matriculation number already exists.')
      return
    }

    onSave({
      ...form,
      fullName: form.fullName.trim(),
      matricNumber: form.matricNumber.trim().toUpperCase(),
      department: form.department.trim(),
      faculty: form.faculty.trim(),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-lg font-bold text-ink">
              {student ? 'Edit student' : 'Add student'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Enter the student's academic information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="rounded-lg p-2 text-muted hover:bg-page"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="fullName"
              name="fullName"
              label="Full name"
              placeholder="Enter student's full name"
              value={form.fullName}
              onChange={updateField}
              required
            />

            <Input
              id="matricNumber"
              name="matricNumber"
              label="Matriculation number"
              placeholder="e.g. VU/CSC/2023/001"
              value={form.matricNumber}
              onChange={updateField}
              required
            />

            <Input
              id="department"
              name="department"
              label="Department"
              placeholder="e.g. Computer Science"
              value={form.department}
              onChange={updateField}
              required
            />

            <Input
              id="faculty"
              name="faculty"
              label="Faculty"
              placeholder="Enter faculty"
              value={form.faculty}
              onChange={updateField}
              required
            />

            <div className="space-y-1.5">
              <label htmlFor="level" className="block text-sm font-medium text-ink">
                Academic level
              </label>
              <select
                id="level"
                name="level"
                value={form.level}
                onChange={updateField}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level} Level
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="status" className="block text-sm font-medium text-ink">
                Account status
              </label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={updateField}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-danger-soft p-3 text-sm text-danger">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-line pt-4 sm:flex-row">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {student ? 'Save changes' : 'Add student'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function StudentsManagement() {
  const [students, setStudents] = useState(getAdminStudents)
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [levelFilter, setLevelFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editingStudent, setEditingStudent] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    saveAdminStudents(students)
  }, [students])

  const departments = useMemo(
    () => [...new Set(students.map((item) => item.department).filter(Boolean))],
    [students],
  )

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase()

    return students.filter((item) => {
      const matchesSearch =
        !query ||
        item.fullName.toLowerCase().includes(query) ||
        item.matricNumber.toLowerCase().includes(query) ||
        item.department.toLowerCase().includes(query)

      const matchesDepartment =
        departmentFilter === 'All' || item.department === departmentFilter

      const matchesLevel =
        levelFilter === 'All' || item.level === levelFilter

      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesLevel &&
        matchesStatus
      )
    })
  }, [students, search, departmentFilter, levelFilter, statusFilter])

  const activeCount = students.filter(
    (item) => item.status === 'Active',
  ).length

  const inactiveCount = students.length - activeCount

  function openAddForm() {
    setEditingStudent(null)
    setShowForm(true)
  }

  function openEditForm(student) {
    setEditingStudent(student)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingStudent(null)
  }

  function handleSave(formData) {
    if (editingStudent) {
      setStudents((current) =>
        current.map((item) =>
          item.id === editingStudent.id
            ? { ...item, ...formData }
            : item,
        ),
      )
    } else {
      setStudents((current) => [
        {
          id: `STU-${Date.now()}`,
          ...formData,
        },
        ...current,
      ])
    }

    closeForm()
  }

  function toggleStatus(studentId) {
    setStudents((current) =>
      current.map((item) =>
        item.id === studentId
          ? {
              ...item,
              status: item.status === 'Active' ? 'Inactive' : 'Active',
            }
          : item,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students Management"
        description="View and manage student records and account status."
        action={
          <Button onClick={openAddForm}>
            <Plus size={18} />
            Add student
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        <StatCard
          label="Total students"
          value={students.length}
          description="Registered student records"
          icon={Users}
        />
        <StatCard
          label="Active accounts"
          value={activeCount}
          description="Students with active accounts"
          icon={UserCheck}
        />
        <StatCard
          label="Inactive accounts"
          value={inactiveCount}
          description="Students with inactive accounts"
          icon={UserX}
        />
      </div>

      <Card padding="p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, matric number..."
              aria-label="Search students"
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            aria-label="Filter by department"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          >
            <option value="All">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={levelFilter}
            onChange={(event) => setLevelFilter(event.target.value)}
            aria-label="Filter by level"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          >
            <option value="All">All levels</option>
            {levels.map((level) => (
              <option key={level} value={level}>
                {level} Level
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by account status"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </Card>

      <Card padding="p-0" className="overflow-hidden">
        <div className="flex flex-col gap-1 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Student directory</h2>
            <p className="mt-1 text-xs text-muted">
              {filteredStudents.length} of {students.length} students
            </p>
          </div>
          <Badge variant="primary">Admin access</Badge>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full md:min-w-[760px] text-left text-sm max-md:block" role="table">
              <thead className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900 max-md:sr-only" role="rowgroup">
                <tr role="row">
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Student</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Matric number</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Department</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Level</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Status</th>
                  <th className="px-5 py-3 text-right font-semibold" role="columnheader">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-line max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
                {filteredStudents.map((item) => {
                  const initials = item.fullName
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()

                  return (
                    <tr key={item.id} className="hover:bg-brand-50/40 max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                      <td className="px-5 py-4 max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                            {initials}
                          </div>
                          <div>
                            <p className="font-semibold text-ink">
                              {item.fullName}
                            </p>
                            <p className="mt-0.5 text-xs text-muted">
                              {item.faculty}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Matric number">
                        {item.matricNumber}
                      </td>

                      <td className="px-5 py-4 text-ink max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Department">
                        {item.department}
                      </td>

                      <td className="px-5 py-4 text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Level">
                        {item.level} Level
                      </td>

                      <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Status">
                        <Badge
                          variant={
                            item.status === 'Active' ? 'success' : 'danger'
                          }
                        >
                          {item.status}
                        </Badge>
                      </td>

                      <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)] max-md:justify-end max-md:before:content-none" role="cell" data-label="Actions">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openEditForm(item)}
                            aria-label={`Edit ${item.fullName}`}
                          >
                            <Pencil size={15} />
                            Edit
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleStatus(item.id)}
                            aria-label={`${
                              item.status === 'Active' ? 'Deactivate' : 'Activate'
                            } ${item.fullName}`}
                          >
                            {item.status === 'Active' ? (
                              <UserX size={16} />
                            ) : (
                              <UserCheck size={16} />
                            )}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <UserRound size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-ink">
              No students found
            </h3>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearch('')
                setDepartmentFilter('All')
                setLevelFilter('All')
                setStatusFilter('All')
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>

      <p className="text-xs text-muted">
        Student records on this page are demonstration data stored in this
        browser. They are not synchronized with CSIS or a backend database.
      </p>

      {showForm && (
        <StudentForm
          student={editingStudent}
          students={students}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
