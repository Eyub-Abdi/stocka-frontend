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
  user: User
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
  created_at?: string
}

export interface BusinessHour {
  day_of_week: number
  is_open: boolean
  open_time: string | null
  close_time: string | null
}

export interface WholesalerProfile {
  id: number
  user: User
  business_name: string
  business_address: string
  business_location: string
  latitude: string | null
  longitude: string | null
  business_registration: string
  tax_id: string
  profile_image: string | null
  is_verified: boolean
  rating: string
  total_orders: number
  business_hours: BusinessHour[]
}

export const authAPI = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post('/auth/login/', credentials)
    const raw = response.data

    // Support both envelope and plain token responses
    const access: string | undefined = raw?.data?.access ?? raw?.access
    const refresh: string | undefined = raw?.data?.refresh ?? raw?.refresh
    const user: User | undefined = raw?.data?.user ?? raw?.user

    if (!access || !refresh) {
      console.warn('Unexpected login response shape:', raw)
    }

    return {
      success: raw?.success ?? true,
      message: raw?.message ?? 'Login successful',
      data: {
        access: access as string,
        refresh: refresh as string,
        user: user as User
      },
      errors: raw?.errors ?? null
    }
  },

  // Logout
  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('refresh_token')
    if (refreshToken) {
      try {
        await api.post('/auth/logout/', { refresh: refreshToken })
      } catch (error) {
        console.error('Logout error:', error)
      }
    }
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile/')
    const raw = response.data
    return (raw?.data ?? raw) as User
  },

  // Get wholesaler profile
  getWholesalerProfile: async (): Promise<WholesalerProfile> => {
    console.log('Requesting wholesaler profile...')
    const response = await api.get('/auth/profile/wholesaler/')
    const raw = response.data
    console.log('Wholesaler profile raw response:', raw)
    return (raw?.data ?? raw) as WholesalerProfile
  },

  // Update business hours
  updateBusinessHours: async (businessHours: BusinessHour[]): Promise<void> => {
    await api.patch('/auth/profile/wholesaler/hours/', { business_hours: businessHours })
  },

  // Update business location
  updateLocation: async (data: { latitude: string; longitude: string }): Promise<void> => {
    console.log('Sending location update:', JSON.stringify(data))
    const response = await api.patch('/auth/profile/wholesaler/location/', data)
    console.log('Location update response:', response)
  },

  // Refresh token
  refreshToken: async (refreshToken: string): Promise<{ access: string }> => {
    const response = await api.post('/auth/token/refresh/', { refresh: refreshToken })
    const raw = response.data
    const access = raw?.access ?? raw?.data?.access
    if (!access) {
      console.warn('Unexpected refresh response shape:', raw)
      throw new Error('Failed to refresh token')
    }
    return { access }
  }
}
