import apiClient, { handleApiError } from './client'
import type { AuthResponse, User } from '../types'

export const authApi = {
  login: async (email: string, password: string): Promise<string> => {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/token/login/', {
        email,
        password,
      })
      return response.data.auth_token
    } catch (error) {
      throw handleApiError(error)
    }
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/token/logout/')
    } catch (error) {
      throw handleApiError(error)
    }
  },

  register: async (
    username: string,
    email: string,
    password: string
  ): Promise<User> => {
    try {
      const response = await apiClient.post<User>('/users/', {
        username,
        email,
        password,
      })
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await apiClient.get<User>('/users/me/')
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },
}

