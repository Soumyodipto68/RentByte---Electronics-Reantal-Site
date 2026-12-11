export type SortDirection = 'asc' | 'desc'

export interface PaginationMeta {
  currentPage: number
  lastPage: number
  perPage: number
  total: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export interface SelectOption<TValue extends string = string> {
  value: TValue
  label: string
  disabled?: boolean
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export type AsyncStatus =
  'idle' | 'loading' | 'success' | 'error' | 'not_connected'

export interface AsyncDataState<T> {
  status: AsyncStatus
  data: T | null
  error: string | null
}
