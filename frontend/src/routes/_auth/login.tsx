import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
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
  Modal,
} from '#/components/ui'
import { validateLoginForm } from '#/features/auth/validation'
import type { FormErrors } from '#/features/auth/validation'
import { isBackendConfigured } from '#/services/api-client'
import type { LoginPayload } from '#/types/user'
import { getDemoUserForEmail, setDemoSessionUser } from '#/services/auth-session'

export const Route = createFileRoute('/_auth/login')({
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<LoginPayload>({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [errors, setErrors] = useState<FormErrors<LoginPayload>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [submittedNotice, setSubmittedNotice] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmittedNotice(false)
    const validationErrors = validateLoginForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    if (!isBackendConfigured()) {
      const user = getDemoUserForEmail(values.email)
      setDemoSessionUser(user)
      void navigate({ to: user.role === 'admin' ? '/admin' : '/profile' })
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Sign in to your RentByte account to manage rentals or listings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {submittedNotice && (
            <BackendNoticeBanner message="Form validation passed. Authentication is not active yet because the Laravel backend API is not connected." />
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              autoComplete="current-password"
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

            <div className="flex items-center justify-between gap-2">
              <Checkbox
                label="Remember me"
                checked={values.rememberMe}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    rememberMe: e.target.checked,
                  }))
                }
              />
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-xs font-semibold text-accent-600 hover:text-accent-700"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Login
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border-subtle" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2.5 text-slate-400">Or</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            leftIcon={
              <svg
                className="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            }
            onClick={() => setSubmittedNotice(true)}
          >
            Continue with Google
          </Button>

          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-accent-600 hover:text-accent-700"
            >
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>

      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Password Recovery"
        description="Reset your RentByte account password."
        size="sm"
        footer={
          <Button variant="primary" onClick={() => setForgotOpen(false)}>
            Close
          </Button>
        }
      >
        <BackendNoticeBanner message="Password reset emails will be dispatched once the Laravel authentication backend is connected." />
      </Modal>
    </>
  )
}
