import { ApiService } from '@/services/api'
import { 
  User, 
  LoginCredentials, 
  RegisterCredentials, 
  ResetPasswordCredentials,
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
    return this.get('/auth/user')
  }

  // Refresh authentication token
  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return this.post('/auth/refresh')
  }

  // Send password reset email
  async forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
    return this.post('/auth/forgot-password', { email })
  }

  // Reset password with token
  async resetPassword(credentials: ResetPasswordCredentials): Promise<ApiResponse<{ message: string }>> {
    return this.post('/auth/reset-password', credentials)
  }

  // Verify email
  async verifyEmail(token: string): Promise<ApiResponse<{ message: string }>> {
    return this.post('/auth/verify-email', { token })
  }

  // Resend verification email
  async resendVerificationEmail(): Promise<ApiResponse<{ message: string }>> {
    return this.post('/auth/resend-verification')
  }

  // Update user profile
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return this.put('/auth/profile', data)
  }

  // Change password
  async changePassword(data: {
    currentPassword: string
    newPassword: string
    newPasswordConfirmation: string
  }): Promise<ApiResponse<{ message: string }>> {
    return this.put('/auth/change-password', data)
  }

  // Delete account
  async deleteAccount(password: string): Promise<ApiResponse<{ message: string }>> {
    return this.delete('/auth/account', {
      data: { password }
    })
  }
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
    refreshToken: authApiService.refreshToken.bind(authApiService),
    forgotPassword: authApiService.forgotPassword.bind(authApiService),
    resetPassword: authApiService.resetPassword.bind(authApiService),
    verifyEmail: authApiService.verifyEmail.bind(authApiService),
    resendVerificationEmail: authApiService.resendVerificationEmail.bind(authApiService),
    updateProfile: authApiService.updateProfile.bind(authApiService),
    changePassword: authApiService.changePassword.bind(authApiService),
    deleteAccount: authApiService.deleteAccount.bind(authApiService),
  }
}

export default authApiService