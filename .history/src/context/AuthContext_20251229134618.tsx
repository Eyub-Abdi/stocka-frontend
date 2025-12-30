import { createContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { authAPI } from '../api/auth'
import type { LoginCredentials, User } from '../api/auth'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<string>
  logout: () => Promise<void>
  error: string | null
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check if user is logged in on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token')
      const savedUser = localStorage.getItem('user')

      if (token) {
        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser))
          } catch (err) {
            console.error('Failed to parse user data:', err)
            localStorage.removeItem('user')
          }
        }
        // If we have token but no user, fetch profile
        if (!savedUser) {
          try {
            const userProfile = await authAPI.getProfile()
            localStorage.setItem('user', JSON.stringify(userProfile))
            setUser(userProfile)
          } catch (err) {
            console.error('Failed to fetch profile on init:', err)
            // Token might be invalid, clear everything
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
          }
        }
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    try {
      setError(null)
      setIsLoading(true)

      const response = await authAPI.login(credentials)

      // Check if login was successful
      if (!response.success) {
        throw new Error(response.message || 'Login failed')
      }

      // Extract tokens and user data from the data envelope
      const { access, refresh, user: userData } = response.data

      console.log('Login response user data:', userData) // Debug log

      // Save tokens
      localStorage.setItem('access_token', access)
      localStorage.setItem('refresh_token', refresh)

      // Save and set user data from login response
      if (userData) {
        localStorage.setItem('user', JSON.stringify(userData))
        setUser(userData)
        console.log('User set to:', userData) // Debug log
      } else {
        console.warn('No user data in login response')
      }

      // Return the success message from backend
      return response.message || 'Login successful'
    } catch (err) {
      const error = err as { response?: { data?: { message?: string; errors?: any } } }
      const errorMessage = error.response?.data?.message || error.response?.data?.errors || 'Login failed. Please check your credentials.'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      // Clear local storage and state
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('user')
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user || !!localStorage.getItem('access_token'),
        isLoading,
        login,
        logout,
        error
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
