import api from './axios'

export interface LoginCredentials {
  username: string
  password: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  errors: any
  meta?: any
}

export interface LoginData {
  access: string
  refresh: string
}

export interface LoginResponse {
  success: boolean
  message: string
  data: LoginData
  errors: any
}

export interface UserProfileData {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
  phone_number: string
  user_type: string
  is_verified: boolean
  created_at: string
}

export interface User {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
  phone_number: string
  user_type: string
  is_verified: boolean
}

export const authAPI = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post('/auth/login/', credentials)
    return response.data
  },

  // Logout
  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('refresh_token')
    if (refreshToken) {
      try {
        await api.post('/api/auth/logout/', { refresh: refreshToken })
      } catch (error) {
        console.error('Logout error:', error)
      }
    }
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile/')
    return response.data.data
  },

  // Refresh token
  refreshToken: async (refreshToken: string): Promise<{ access: string }> => {
    const response = await api.post('/auth/token/refresh/', { refresh: refreshToken })
    return response.data.data
  }
}
