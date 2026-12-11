import { isBackendConfigured } from './api-client'
import type { User } from '#/types/user'

/**
 * Auth session boundary for route guards.
 * Returns null until Laravel Sanctum / token session integration is connected.
 * Never reads from localStorage/sessionStorage or fabricates a user.
 */
export function getCurrentSessionUser(): User | null {
  if (!isBackendConfigured()) {
    return null
  }
  return null
}

export function isAdminAuthenticated(): boolean {
  const user = getCurrentSessionUser()
  return user !== null && user.role === 'admin' && user.status === 'active'
}
