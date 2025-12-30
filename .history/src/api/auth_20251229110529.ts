import api from './axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: {
    id: number;
    email: string;
    username: string;
    role: string;
    business_name?: string;
  };
}

export interface User {
  id: number;
  email: string;
  username: string;
  role: string;
  business_name?: string;
}

export const authAPI = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post('/api/auth/login/', credentials);
    return response.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      try {
        await api.post('/api/auth/logout/', { refresh: refreshToken });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await api.get('/api/auth/profile/');
    return response.data;
  },

  // Refresh token
  refreshToken: async (refreshToken: string): Promise<{ access: string }> => {
    const response = await api.post('/api/auth/refresh/', { refresh: refreshToken });
    return response.data;
  },
};
