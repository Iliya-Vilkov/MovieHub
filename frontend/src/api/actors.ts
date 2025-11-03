import apiClient, { handleApiError } from './client'
import type { Actor } from '../types'

export const actorsApi = {
  getActors: async (): Promise<Actor[]> => {
    try {
      const response = await apiClient.get<{ results: Actor[] }>('/actors/')
      return response.data.results
    } catch (error) {
      throw handleApiError(error)
    }
  },

  getActor: async (id: number): Promise<Actor> => {
    try {
      const response = await apiClient.get<Actor>(`/actors/${id}/`)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },
}

