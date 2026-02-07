// Core user types
export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user' | 'moderator'
  emailVerifiedAt?: string
  createdAt: string
  updatedAt: string
}

// Authentication types
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
  passwordConfirmation: string
}

export interface ResetPasswordCredentials {
  email: string
  password: string
  passwordConfirmation: string
  token: string
}

// API Response types
export interface ApiResponse<T = any> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    currentPage: number
    lastPage: number
    perPage: number
    total: number
  }
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
}

// Common UI types
export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

export interface TableColumn<T = any> {
  key: keyof T
  header: string
  sortable?: boolean
  render?: (value: any, item: T) => React.ReactNode
}

// Form types
export interface FormFieldError {
  message: string
}

// Navigation types
export interface NavigationItem {
  label: string
  href: string
  icon?: string
  active?: boolean
  children?: NavigationItem[]
}

// Dashboard types
export interface DashboardStats {
  totalUsers: number
  totalRevenue: number
  totalOrders: number
  growthRate: number
}

// Profile types
export interface UserProfile extends User {
  bio?: string
  website?: string
  location?: string
  preferences: {
    theme: 'light' | 'dark' | 'system'
    language: string
    notifications: {
      email: boolean
      push: boolean
      inApp: boolean
    }
  }
}

// Settings types
export interface AppSettings {
  siteName: string
  siteDescription: string
  maintenanceMode: boolean
  allowRegistration: boolean
  emailVerificationRequired: boolean
}

// Subscription types (for SaaS)
export interface Plan {
  id: string
  name: string
  description: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  popular?: boolean
}

export interface Subscription {
  id: string
  plan: Plan
  status: 'active' | 'canceled' | 'expired' | 'past_due'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
}

// Generic types
export type ID = string | number
export type Timestamp = string
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'