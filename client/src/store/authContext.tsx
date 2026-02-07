import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { AuthState, User, LoginCredentials, RegisterCredentials } from '@/types'
import { STORAGE_KEYS } from '@/constants'
import { useAuthService } from '@/features/auth/services/authService'

// Auth action types
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'AUTH_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: { user: User } }
  | { type: 'SET_LOADING'; payload: boolean }

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
}

// Auth reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        isLoading: true,
      }
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      }
    case 'AUTH_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      }
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload.user,
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      }
    default:
      return state
  }
}

// Context interface
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
  checkAuth: () => Promise<void>
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Auth provider props
interface AuthProviderProps {
  children: ReactNode
}

// Auth provider component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)
  
  // Import auth service functions
  const { loginUser, registerUser, getCurrentUser } = useAuthService()

  // Check authentication status on mount
  useEffect(() => {
    checkAuth()
  }, [])

  // Login function
  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      dispatch({ type: 'AUTH_START' })
      
      const response = await loginUser(credentials)
      const { user, token } = response.data
      
      // Store auth data
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
      
      dispatch({ 
        type: 'AUTH_SUCCESS', 
        payload: { user, token } 
      })
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE' })
      throw error
    }
  }

  // Register function
  const register = async (credentials: RegisterCredentials): Promise<void> => {
    try {
      dispatch({ type: 'AUTH_START' })
      
      const response = await registerUser(credentials)
      const { user, token } = response.data
      
      // Store auth data
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
      
      dispatch({ 
        type: 'AUTH_SUCCESS', 
        payload: { user, token } 
      })
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE' })
      throw error
    }
  }

  // Logout function
  const logout = (): void => {
    // Clear storage
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    
    dispatch({ type: 'LOGOUT' })
  }

  // Update user function
  const updateUser = (user: User): void => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    dispatch({ type: 'UPDATE_USER', payload: { user } })
  }

  // Check authentication status
  const checkAuth = async (): Promise<void> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
      const userStr = localStorage.getItem(STORAGE_KEYS.USER)
      
      if (!token || !userStr) {
        dispatch({ type: 'AUTH_FAILURE' })
        return
      }

      // Verify token with server
      const response = await getCurrentUser()
      const user = response.data
      
      dispatch({ 
        type: 'AUTH_SUCCESS', 
        payload: { user, token } 
      })
    } catch (error) {
      // Token is invalid, clear storage
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.USER)
      dispatch({ type: 'AUTH_FAILURE' })
    }
  }

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    checkAuth,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}