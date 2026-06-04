export type UserRole = 'viewer' | 'analyst' | 'admin' | 'super_admin' | 'member'

export interface AdminUser {
  id:           string
  email:        string
  full_name:    string
  role:         UserRole
  is_active:    boolean
  created_at:   string
}

export interface TableColumn<T> {
  key:       keyof T | string
  header:    string
  render?:   (value: unknown, row: T) => React.ReactNode
  sortable?: boolean
  align?:    'left' | 'right' | 'center'
}

export interface PaginatedResponse<T> {
  data:        T[]
  total:       number
  page:        number
  perPage:     number
  totalPages:  number
}

export interface ApiResponse<T> {
  data?:    T
  error?:   string
  message?: string
}

export interface AdminStat {
  label:  string
  value:  string | number
  icon:   string
  trend?: 'up' | 'down' | 'flat'
}
