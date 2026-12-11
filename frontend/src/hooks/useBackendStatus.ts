import { isBackendConfigured } from '#/services/api-client'

export function useBackendStatus() {
  return {
    isConnected: isBackendConfigured(),
  }
}
