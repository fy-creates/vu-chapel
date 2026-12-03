import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Pencil,
  ShieldCheck,
  UserCheck,
  UserX,
  Users,
  X,
  KeyRound,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

import { getAccounts, saveAccounts } from '../../data/workerData'

const emptyForm = {
  fullName: '',
  email: '',
  role: 'Protocol Officer',
  status: 'Active',
  password: '',
}

function AccountForm({ account, accounts, onClose, onSave }) {
  const [form, setForm] = useState(
    account ? { ...account, password: '' } : emptyForm,
  )
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const duplicate = accounts.some(
      (item) =>
        item.email.toLowerCase() === form.email.trim().toLowerCase() &&
        item.id !== account?.id,
    )

    if (duplicate) {
      setError('An account with this email address already exists.')
      return
    }

    if (!account && !form.password.trim()) {
      setError('Enter an initial password for this account.')
      return
    }

    onSave({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      status: form.status,
      password: form.password,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-lg font-bold text-ink">
              {account ? 'Edit account' : 'Create account'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Create a Protocol Officer or Administrator account.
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
          <Input
            id="fullName"
            name="fullName"
            label="Full name"
            placeholder="Enter full name"
            value={form.fullName}
            onChange={updateField}
            required
          />

          <Input
            id="email"
            name="email"
            inputType="email"
            label="Login email"
            placeholder="Enter email address"
            value={form.email}
            onChange={updateField}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="role" className="block text-sm font-medium text-ink">
                Account role
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={updateField}
                className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
              >
                <option value="Protocol Officer">Protocol Officer</option>
                <option value="Administrator">Administrator</option>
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
                className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <Input
            id="password"
            name="password"
            inputType="password"
            label={account ? 'New password (optional)' : 'Initial password'}
            placeholder={
              account ? 'Leave blank to keep current password' : 'Assign a password'
            }
            value={form.password}
            onChange={updateField}
            required={!account}
          />

          <div className="rounded-lg border border-line bg-page p-3 text-xs text-muted">
            <p className="font-semibold text-ink">Authentication integration pending</p>
            <p className="mt-1">
              This frontend demo does not create working login credentials.
              Passwords are not saved in browser storage. The backend must
              securely process and hash passwords.
            </p>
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
              {account ? 'Save changes' : 'Create account'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <Card className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-muted">{title}</p>
        <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
        <p className="mt-1 text-xs text-muted">{description}</p>
      </div>
      <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
        <Icon size={21} />
      </div>
    </Card>
  )
}

export default function WorkersManagement() {
  const [accounts, setAccounts] = useState(getAccounts)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editingAccount, setEditingAccount] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    saveAccounts(accounts)
  }, [accounts])

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLowerCase()

    return accounts.filter((account) => {
      const matchesSearch =
        !query ||
        account.fullName.toLowerCase().includes(query) ||
        account.email.toLowerCase().includes(query) ||
        account.id.toLowerCase().includes(query)

      const matchesRole = roleFilter === 'All' || account.role === roleFilter
      const matchesStatus =
        statusFilter === 'All' || account.status === statusFilter

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [accounts, search, roleFilter, statusFilter])

  const activeCount = accounts.filter(
    (account) => account.status === 'Active',
  ).length

  const protocolCount = accounts.filter(
    (account) => account.role === 'Protocol Officer',
  ).length

  const adminCount = accounts.filter(
    (account) => account.role === 'Administrator',
  ).length

  function openAddForm() {
    setEditingAccount(null)
    setShowForm(true)
    setNotice('')
  }

  function openEditForm(account) {
    setEditingAccount(account)
    setShowForm(true)
    setNotice('')
  }

  function closeForm() {
    setShowForm(false)
    setEditingAccount(null)
  }

  function handleSave(formData) {
    if (editingAccount) {
      setAccounts((current) =>
        current.map((item) =>
          item.id === editingAccount.id
            ? {
                ...item,
                fullName: formData.fullName,
                email: formData.email,
                role: formData.role,
                status: formData.status,
              }
            : item,
        ),
      )
    } else {
      setAccounts((current) => [
        {
          id: `ACC-${Date.now()}`,
          fullName: formData.fullName,
          email: formData.email,
          role: formData.role,
          status: formData.status,
          dateAdded: new Date().toISOString().slice(0, 10),
        },
        ...current,
      ])
    }

    closeForm()
    setNotice(
      'Account profile saved in this browser. Login credentials are not active until backend authentication is connected.',
    )
  }

  function toggleStatus(accountId) {
    const account = accounts.find((item) => item.id === accountId)

    if (
      account?.role === 'Administrator' &&
      account.status === 'Active' &&
      accounts.filter(
        (item) =>
          item.role === 'Administrator' && item.status === 'Active',
      ).length === 1
    ) {
      setNotice('The last active administrator account cannot be deactivated.')
      return
    }

    setAccounts((current) =>
      current.map((item) =>
        item.id === accountId
          ? {
              ...item,
              status: item.status === 'Active' ? 'Inactive' : 'Active',
            }
          : item,
      ),
    )

    setNotice('Account status updated in this browser.')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workers & Access Management"
        description="Manage Protocol Officer and Administrator account profiles."
        action={
          <Button onClick={openAddForm}>
            <Plus size={18} />
            Create account
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total accounts"
          value={accounts.length}
          description="Registered account profiles"
          icon={Users}
        />
        <StatCard
          title="Active accounts"
          value={activeCount}
          description="Accounts marked active"
          icon={UserCheck}
        />
        <StatCard
          title="Protocol officers"
          value={protocolCount}
          description="Protocol access profiles"
          icon={ShieldCheck}
        />
        <StatCard
          title="Administrators"
          value={adminCount}
          description="Administrator profiles"
          icon={KeyRound}
        />
      </div>

      {notice && (
        <div className="rounded-lg border border-line bg-brand-50 p-3 text-sm text-brand-900">
          {notice}
        </div>
      )}

      <Card padding="p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or ID..."
              aria-label="Search accounts"
              className="w-full rounded-lg border border-line bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none focus:border-brand-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter by role"
            className="rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none"
          >
            <option value="All">All roles</option>
            <option value="Protocol Officer">Protocol Officer</option>
            <option value="Administrator">Administrator</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
            className="rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none"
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
            <h2 className="font-semibold text-ink">Account directory</h2>
            <p className="mt-1 text-xs text-muted">
              {filteredAccounts.length} of {accounts.length} accounts
            </p>
          </div>
          <Badge variant="primary">Admin access</Badge>
        </div>

        {filteredAccounts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-page text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Account</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Date added</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredAccounts.map((account) => {
                  const initials = account.fullName
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()

                  return (
                    <tr key={account.id} className="hover:bg-brand-50/40">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                            {initials}
                          </div>
                          <div>
                            <p className="font-semibold text-ink">
                              {account.fullName}
                            </p>
                            <p className="text-xs text-muted">{account.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted">{account.email}</td>
                      <td className="px-5 py-4">
                        <Badge variant="primary">{account.role}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          variant={
                            account.status === 'Active' ? 'success' : 'danger'
                          }
                        >
                          {account.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-muted">
                        {account.dateAdded || '—'}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openEditForm(account)}
                          >
                            <Pencil size={15} />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleStatus(account.id)}
                            aria-label={`${
                              account.status === 'Active' ? 'Deactivate' : 'Activate'
                            } ${account.fullName}`}
                          >
                            {account.status === 'Active' ? (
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
            <Users size={28} className="mx-auto text-brand-700" />
            <h3 className="mt-4 font-semibold text-ink">No accounts found</h3>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </Card>

      <div className="rounded-xl border border-line bg-page p-4 text-xs text-muted">
        <p className="font-semibold text-ink">Demo mode</p>
        <p className="mt-1">
          Account profiles are stored in this browser only. Login, password
          assignment, password resets and role enforcement require backend
          authentication. No passwords are stored by this page.
        </p>
      </div>

      {showForm && (
        <AccountForm
          account={editingAccount}
          accounts={accounts}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
