import { ApiService } from '@/services/api'
import { 
  User, 
  LoginCredentials, 
  RegisterCredentials, 
  ApiResponse 
} from '@/types'

class AuthApiService extends ApiService {
  // Login user
  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    return this.post('/auth/login', credentials)
  }

  // Register user
  async register(credentials: RegisterCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    return this.post('/auth/register', credentials)
  }

  // Logout user
  async logout(): Promise<ApiResponse<null>> {
    return this.post('/auth/logout')
  }

  // Get current authenticated user
  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.get('/user')
  }

  // TODO: Implement additional endpoints in future iterations
  // - Refresh authentication token
  // - Send password reset email  
  // - Reset password with token
  // - Verify email
  // - Update user profile
  // - Change password
}

// Create singleton instance
const authApiService = new AuthApiService()

// Hook for using auth service in components
export const useAuthService = () => {
  return {
    loginUser: authApiService.login.bind(authApiService),
    registerUser: authApiService.register.bind(authApiService),
    logoutUser: authApiService.logout.bind(authApiService),
    getCurrentUser: authApiService.getCurrentUser.bind(authApiService),
  }
}

export default authApiService