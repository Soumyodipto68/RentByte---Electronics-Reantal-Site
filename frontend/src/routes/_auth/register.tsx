import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
} from '#/components/ui'
import { validateRegisterForm } from '#/features/auth/validation'
import type { FormErrors } from '#/features/auth/validation'
import { isBackendConfigured } from '#/services/api-client'
import type { RegisterPayload } from '#/types/user'
import { setDemoSessionUser } from '#/services/auth-session'
import { MOCK_RENTER } from '#/services/mock-data'

export const Route = createFileRoute('/_auth/register')({
  component: RegisterPage,
})

function RegisterPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<RegisterPayload>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  })
  const [errors, setErrors] = useState<FormErrors<RegisterPayload>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [submittedNotice, setSubmittedNotice] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmittedNotice(false)
    const validationErrors = validateRegisterForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    if (!isBackendConfigured()) {
      setDemoSessionUser({
        ...MOCK_RENTER,
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
      })
      void navigate({ to: '/profile' })
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Create your RentByte account</CardTitle>
        <CardDescription>
          Sign up with a single account to rent equipment or list your own gear.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {submittedNotice && (
          <BackendNoticeBanner message="Registration details validated. Account creation is not persisted yet because the Laravel backend API is not connected." />
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Alex Johnson"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, fullName: e.target.value }))
              if (errors.fullName)
                setErrors((prev) => ({ ...prev, fullName: undefined }))
            }}
            error={errors.fullName}
            leftIcon={<User className="h-4 w-4" />}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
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
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, phone: e.target.value }))
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            error={errors.phone}
            leftIcon={<Phone className="h-4 w-4" />}
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            required
            value={values.password}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, password: e.target.value }))
              if (errors.password)
                setErrors((prev) => ({ ...prev, password: undefined }))
            }}
            error={errors.password}
            leftIcon={<Lock className="h-4 w-4" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-slate-400 hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />

          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
            value={values.confirmPassword}
            onChange={(e) => {
              setValues((prev) => ({
                ...prev,
                confirmPassword: e.target.value,
              }))
              if (errors.confirmPassword)
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
            }}
            error={errors.confirmPassword}
            leftIcon={<Lock className="h-4 w-4" />}
          />

          <Checkbox
            label="I agree to the Terms and Conditions"
            description="By creating an account, you agree to RentByte's marketplace terms and privacy policy."
            checked={values.acceptedTerms}
            onChange={(e) => {
              setValues((prev) => ({
                ...prev,
                acceptedTerms: e.target.checked,
              }))
              if (errors.acceptedTerms)
                setErrors((prev) => ({ ...prev, acceptedTerms: undefined }))
            }}
            error={errors.acceptedTerms}
          />

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-accent-600 hover:text-accent-700"
          >
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
