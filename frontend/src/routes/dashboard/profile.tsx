import { ShieldCheck } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { AccountStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { ProfileForm } from '#/components/forms/ProfileForm'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ErrorState,
  Skeleton,
} from '#/components/ui'
import { useUserProfile } from '#/hooks/useRenterData'

export const Route = createFileRoute('/dashboard/profile')({
  component: ProfilePage,
})

function ProfilePage() {
  const { profile, isLoading, error, isBackendConnected, refetch } =
    useUserProfile()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Account"
        description="Manage your contact details, profile photo, and account information."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Profile data is empty because the Laravel backend API is not connected yet. You can still preview and validate profile edits below." />
      )}

      {isLoading ? (
        <Skeleton className="h-96 w-full rounded-2xl" />
      ) : error ? (
        <ErrorState
          title="Unable to load profile"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Card>
              <CardHeader>
                <CardTitle>Edit Profile Information</CardTitle>
                <CardDescription>
                  Keep your contact details accurate for equipment pickups and
                  rental communications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProfileForm
                  key={profile?.id ?? 'unauthenticated'}
                  initialUser={profile}
                  isBackendConnected={isBackendConnected}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Account Status</span>
                  {profile ? (
                    <AccountStatusBadge status={profile.status} />
                  ) : (
                    <span className="text-xs font-medium text-slate-400">
                      Not loaded
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Member Since</span>
                  <span className="font-medium text-slate-900">
                    {profile?.createdAt ?? '—'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-surface-subtle p-3 text-xs text-slate-600">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>
                    A single RentByte account lets you both rent equipment and
                    publish your own listings.
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
