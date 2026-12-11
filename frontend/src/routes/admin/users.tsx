import { Edit, Eye, Search } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AccountStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Button,
  DataTable,
  ErrorState,
  Input,
  Modal,
  Select,
} from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useAdminUsers } from '#/hooks/useAdminData'
import { API_NOT_CONNECTED_MESSAGE } from '#/lib/constants'
import type { AccountStatus, User } from '#/types/user'

export const Route = createFileRoute('/admin/users')({
  component: AdminUsersPage,
})

function AdminUsersPage() {
  const { users, isLoading, error, isBackendConnected, refetch } =
    useAdminUsers()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all')
  const [viewUser, setViewUser] = useState<User | null>(null)
  const [editUser, setEditUser] = useState<User | null>(null)
  const [editStatus, setEditStatus] = useState<AccountStatus>('active')

  const filteredUsers = users.filter((u) => {
    const matchesQuery =
      !query.trim() ||
      u.fullName.toLowerCase().includes(query.trim().toLowerCase()) ||
      u.email.toLowerCase().includes(query.trim().toLowerCase())
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter
    return matchesQuery && matchesStatus
  })

  const columns: ReadonlyArray<TableColumn<User>> = [
    {
      key: 'user',
      header: 'User',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.fullName}</p>
          <p className="text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Location',
      render: (row) => (
        <span className="text-slate-600">{row.location ?? '—'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Account Status',
      render: (row) => <AccountStatusBadge status={row.status} />,
    },
    {
      key: 'joined',
      header: 'Joined',
      render: (row) => (
        <span className="text-xs text-slate-500">{row.createdAt}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewUser(row)}
            leftIcon={<Eye className="h-3.5 w-3.5" />}
          >
            View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setEditUser(row)
              setEditStatus(row.status)
            }}
            leftIcon={<Edit className="h-3.5 w-3.5" />}
          >
            Edit
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        description="Search registered users, review account status, and manage user records."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="User directory and account moderation will be active once connected to the Laravel backend." />
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            aria-label="Search users"
            placeholder="Search by name or email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
        <div className="sm:w-52">
          <Select
            aria-label="Filter by account status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | AccountStatus)
            }
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'pending_verification', label: 'Pending Verification' },
              { value: 'suspended', label: 'Suspended' },
              { value: 'deactivated', label: 'Deactivated' },
            ]}
          />
        </div>
      </div>

      {error ? (
        <ErrorState
          title="Unable to load users"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <DataTable
          columns={columns}
          data={filteredUsers}
          getRowKey={(u) => u.id}
          isLoading={isLoading}
          emptyTitle="No users found."
          emptyDescription="Registered RentByte user accounts will appear here once supplied by the backend."
        />
      )}

      {/* View User Modal */}
      <Modal
        open={Boolean(viewUser)}
        onClose={() => setViewUser(null)}
        title="User Details"
        description={viewUser?.email}
        footer={
          <Button variant="outline" onClick={() => setViewUser(null)}>
            Close
          </Button>
        }
      >
        {viewUser && (
          <dl className="divide-y divide-border-subtle text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Full Name</dt>
              <dd className="font-medium text-slate-900">
                {viewUser.fullName}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Phone</dt>
              <dd className="font-medium text-slate-900">
                {viewUser.phone ?? '—'}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Status</dt>
              <dd>
                <AccountStatusBadge status={viewUser.status} />
              </dd>
            </div>
          </dl>
        )}
      </Modal>

      {/* Edit User Modal */}
      <Modal
        open={Boolean(editUser)}
        onClose={() => setEditUser(null)}
        title="Edit User Account"
        description={editUser?.fullName}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditUser(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!isBackendConnected}
              title={API_NOT_CONNECTED_MESSAGE}
              onClick={() => setEditUser(null)}
            >
              Save Changes
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {!isBackendConnected && <BackendNoticeBanner />}
          <Select
            label="Account Status"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value as AccountStatus)}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'pending_verification', label: 'Pending Verification' },
              { value: 'suspended', label: 'Suspended' },
              { value: 'deactivated', label: 'Deactivated' },
            ]}
          />
        </div>
      </Modal>
    </div>
  )
}
