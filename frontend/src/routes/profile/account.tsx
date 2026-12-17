import { createFileRoute } from '@tanstack/react-router'
import { ShieldCheck } from 'lucide-react'
import { AccountStatusBadge } from '#/components/dashboard'
import { ProfileForm } from '#/components/forms/ProfileForm'
import { PageHeader } from '#/components/layout/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Skeleton } from '#/components/ui'
import { useUserProfile } from '#/hooks/useRenterData'

export const Route = createFileRoute('/profile/account')({
  component: ProfileAccountPage,
})

function ProfileAccountPage() {
  const { profile, isLoading, isBackendConnected } = useUserProfile()

  return (
    <div className="space-y-6">
      <PageHeader title="Account Details" description="Manage your profile, contact details, and Kolkata location." />
      {isLoading ? (
        <Skeleton className="h-96 w-full rounded-2xl" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-8">
            <CardHeader>
              <CardTitle>Edit Profile Information</CardTitle>
              <CardDescription>Keep your information accurate for rentals and listing inquiries.</CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileForm key={profile?.id ?? 'demo-profile'} initialUser={profile} isBackendConnected={isBackendConnected} />
            </CardContent>
          </Card>
          <Card className="lg:col-span-4">
            <CardHeader><CardTitle>Account Information</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Account Status</span>
                {profile ? <AccountStatusBadge status={profile.status} /> : null}
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-surface-subtle p-3 text-xs text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                <span>One RentByte account supports both renting and publishing equipment in Kolkata.</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
