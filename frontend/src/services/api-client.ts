export class BackendNotConnectedError extends Error {
  constructor(
    message = 'Backend API is not connected yet. Configure VITE_API_BASE_URL to enable Laravel API integration.',
  ) {
    super(message)
    this.name = 'BackendNotConnectedError'
  }
}

export class ApiRequestError extends Error {
  readonly status: number
  readonly errors?: Record<string, string[]>

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>,
  ) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.errors = errors
  }
}

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
}

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ?? ''

export function isBackendConfigured(): boolean {
  return API_BASE_URL.length > 0
}

function buildUrl(path: string, params?: RequestOptions['params']): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = new URL(`${API_BASE_URL.replace(/\/$/, '')}${normalizedPath}`)

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    }
  }

  return url.toString()
}

export async function apiRequest<TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> {
  if (!isBackendConfigured()) {
    throw new BackendNotConnectedError()
  }

  const { body, params, headers, ...rest } = options
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData

  const response = await fetch(buildUrl(path, params), {
    ...rest,
    headers: {
      Accept: 'application/json',
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...headers,
    },
    credentials: 'include',
    body:
      body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  })

  if (!response.ok) {
    let payload: {
      message?: string
      errors?: Record<string, string[]>
    } | null = null
    try {
      payload = (await response.json()) as {
        message?: string
        errors?: Record<string, string[]>
      }
    } catch {
      payload = null
    }

    throw new ApiRequestError(
      payload?.message ?? `Request failed with status ${response.status}`,
      response.status,
      payload?.errors,
    )
  }

  if (response.status === 204) {
    return undefined as TResponse
  }

  return (await response.json()) as TResponse
}
