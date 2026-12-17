import type { User } from '#/types/user'
import { MOCK_ADMIN, MOCK_OWNER, MOCK_RENTER } from './mock-data'

const SESSION_KEY = 'rentbyte-demo-user'

export function getCurrentSessionUser(): User | null {
  if (typeof window === 'undefined') {
    return null
  }
  const stored = window.sessionStorage.getItem(SESSION_KEY)
  if (!stored) return null
  try {
    return JSON.parse(stored) as User
  } catch {
    return null
  }
}

export function setDemoSessionUser(user: User): void {
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

export function clearDemoSession(): void {
  window.sessionStorage.removeItem(SESSION_KEY)
}

export function isAuthenticated(): boolean {
  return getCurrentSessionUser() !== null
}

export function getDemoUserForEmail(email: string): User {
  const normalized = email.trim().toLowerCase()
  if (normalized.startsWith('admin')) return MOCK_ADMIN
  if (normalized.startsWith('owner')) return MOCK_OWNER
  return { ...MOCK_RENTER, email: normalized || MOCK_RENTER.email }
}

export function isAdminAuthenticated(): boolean {
  const user = getCurrentSessionUser()
  return user !== null && user.role === 'admin' && user.status === 'active'
}
