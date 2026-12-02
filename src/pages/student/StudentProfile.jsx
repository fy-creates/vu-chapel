
import {
  UserRound,
  GraduationCap,
  BookOpen,
  Building2,
  ShieldCheck,
  Fingerprint,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import { student } from '../../data/studentData'

function ProfileField({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-[#eadfe9] bg-white p-4">
      <div className="flex items-center gap-2 text-xs font-medium text-[#8b7b8b]">
        <Icon size={15} />
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-semibold text-[#32102f]">
        {value || 'Not available'}
      </p>
    </div>
  )
}

export default function StudentProfile() {
  const initials = student.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="View your student information and university identity."
      />

      {/* Student identity card */}
      <section className="overflow-hidden rounded-xl border border-[#eadfe9] bg-white">
        <div className="h-28 bg-gradient-to-r from-[#450b36] via-[#86134f] to-[#a51c68]" />

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#fce7f3] text-2xl font-bold text-[#86134f] shadow-sm">
                {initials}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-[#32102f]">
                  {student.fullName}
                </h2>
                <p className="mt-1 text-sm text-[#746273]">
                  {student.matricNumber}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
              <ShieldCheck size={15} />
              Student account
            </span>
          </div>
        </div>
      </section>

      {/* Academic information */}
      <section className="rounded-xl border border-[#eadfe9] bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-[#fce7f3] p-3 text-[#a51c68]">
            <GraduationCap size={21} />
          </div>
          <div>
            <h2 className="font-bold text-[#32102f]">
              Academic information
            </h2>
            <p className="mt-1 text-xs text-[#746273]">
              Your registered university details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ProfileField
            label="Full name"
            value={student.fullName}
            icon={UserRound}
          />

          <ProfileField
            label="Matriculation number"
            value={student.matricNumber}
            icon={Fingerprint}
          />

          <ProfileField
            label="Department"
            value={student.department}
            icon={BookOpen}
          />

          <ProfileField
            label="Faculty"
            value={student.faculty}
            icon={Building2}
          />

          <ProfileField
            label="Academic level"
            value={`${student.level} Level`}
            icon={GraduationCap}
          />
        </div>
      </section>

      {/* Account information */}
      <section className="rounded-xl border border-[#eadfe9] bg-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-[#fce7f3] p-3 text-[#a51c68]">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#32102f]">
              Account information
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#746273]">
              Your profile information is maintained by the university.
              If any information is incorrect, contact the appropriate
              university administrator for assistance.
            </p>
          </div>
        </div>
      </section>

      <p className="text-xs text-[#8b7b8b]">
        Profile information displayed here is demonstration data.
      </p>
    </div>
  )
}
