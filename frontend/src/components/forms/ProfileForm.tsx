import { Camera, Mail, MapPin, Phone, User as UserIcon } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Button, Input, Textarea } from '#/components/ui'
import type { FormErrors } from '#/features/auth/validation'
import type { User, UserProfileUpdatePayload } from '#/types/user'
import { BackendNoticeBanner } from './BackendNoticeBanner'

export interface ProfileFormProps {
  initialUser?: User | null
  isBackendConnected: boolean
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ProfileForm({
  initialUser,
  isBackendConnected,
}: ProfileFormProps) {
  const [values, setValues] = useState<UserProfileUpdatePayload>({
    fullName: initialUser?.fullName ?? '',
    email: initialUser?.email ?? '',
    phone: initialUser?.phone ?? '',
    location: initialUser?.location ?? '',
    bio: initialUser?.bio ?? '',
    avatarFile: null,
  })
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialUser?.avatarUrl ?? null,
  )
  const [errors, setErrors] = useState<FormErrors<UserProfileUpdatePayload>>({})
  const [submittedNotice, setSubmittedNotice] = useState(false)

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null
    if (!file) return
    setValues((prev) => ({ ...prev, avatarFile: file }))
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmittedNotice(false)
    const nextErrors: FormErrors<UserProfileUpdatePayload> = {}

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (!isBackendConnected) {
      setSubmittedNotice(true)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submittedNotice && (
        <BackendNoticeBanner message="Profile changes validated. Updates are not saved yet because the Laravel backend API is not connected." />
      )}

      {/* Avatar selection preview */}
      <div className="flex flex-wrap items-center gap-5">
        <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-surface-muted text-slate-400">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <UserIcon className="h-8 w-8" aria-hidden="true" />
          )}
        </div>
        <div className="space-y-1.5">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-surface-subtle">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Choose Profile Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
          </label>
          <p className="text-xs text-slate-500">
            JPG, PNG or WebP. Local preview only until backend upload is
            connected.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          required
          placeholder="Enter your full name"
          value={values.fullName}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, fullName: e.target.value }))
            if (errors.fullName)
              setErrors((prev) => ({ ...prev, fullName: undefined }))
          }}
          error={errors.fullName}
          leftIcon={<UserIcon className="h-4 w-4" />}
        />

        <Input
          label="Email Address"
          type="email"
          required
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, email: e.target.value }))
            if (errors.email)
              setErrors((prev) => ({ ...prev, email: undefined }))
          }}
          error={errors.email}
          leftIcon={<Mail className="h-4 w-4" />}
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={values.phone ?? ''}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, phone: e.target.value }))
          }
          leftIcon={<Phone className="h-4 w-4" />}
        />

        <Input
          label="Location"
          placeholder="City, State"
          value={values.location ?? ''}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, location: e.target.value }))
          }
          leftIcon={<MapPin className="h-4 w-4" />}
        />
      </div>

      <Textarea
        label="Bio"
        placeholder="Tell equipment owners a little about your projects or background..."
        value={values.bio ?? ''}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, bio: e.target.value }))
        }
      />

      <div className="flex justify-end">
        <Button type="submit" variant="primary">
          Save Profile Changes
        </Button>
      </div>
    </form>
  )
}
