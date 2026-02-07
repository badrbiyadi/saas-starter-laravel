import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { API_BASE_URL, STORAGE_KEYS, HTTP_STATUS, ERROR_MESSAGES } from '@/constants'
import { ApiResponse } from '@/types'

// Custom ApiError class
export class ApiError extends Error {
  public errors?: Record<string, string[]>
  public status?: number

  constructor(message: string, errors?: Record<string, string[]>, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.errors = errors
    this.status = status
  }
}

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    return response
  },
  (error) => {
    const { response } = error

    // Network error
    if (!response) {
      throw new ApiError(ERROR_MESSAGES.NETWORK_ERROR)
    }

    // Handle different HTTP status codes
    switch (response.status) {
      case HTTP_STATUS.UNAUTHORIZED:
        // Clear auth data on unauthorized
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
        localStorage.removeItem(STORAGE_KEYS.USER)
        
        // Redirect to login if not already there
        if (!window.location.pathname.includes('/auth/login')) {
          window.location.href = '/auth/login'
        }
        
        throw new ApiError(ERROR_MESSAGES.UNAUTHORIZED, response.data?.errors, response.status)

      case HTTP_STATUS.FORBIDDEN:
        throw new ApiError(ERROR_MESSAGES.FORBIDDEN, response.data?.errors, response.status)

      case HTTP_STATUS.NOT_FOUND:
        throw new ApiError(ERROR_MESSAGES.NOT_FOUND, response.data?.errors, response.status)

      case HTTP_STATUS.UNPROCESSABLE_ENTITY:
        throw new ApiError(
          response.data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
          response.data?.errors,
          response.status
        )

      case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        throw new ApiError(ERROR_MESSAGES.SERVER_ERROR, response.data?.errors, response.status)

      default:
        throw new ApiError(
          response.data?.message || 'An unexpected error occurred',
          response.data?.errors,
          response.status
        )
    }
  }
)

// Generic API methods
export class ApiService {
  protected api = api

  protected async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.api.get<ApiResponse<T>>(url, config)
    return response.data
  }

  protected async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.api.post<ApiResponse<T>>(url, data, config)
    return response.data
  }

  protected async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.api.put<ApiResponse<T>>(url, data, config)
    return response.data
  }

  protected async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.api.patch<ApiResponse<T>>(url, data, config)
    return response.data
  }

  protected async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.api.delete<ApiResponse<T>>(url, config)
    return response.data
  }

  // File upload helper
  protected async uploadFile<T>(
    url: string, 
    file: File, 
    additionalData?: Record<string, any>
  ): Promise<ApiResponse<T>> {
    const formData = new FormData()
    formData.append('file', file)
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value)
      })
    }

    const response = await this.api.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  }
}

// Export axios instance for direct use if needed
export { api }
export default api