import apiClient, { handleApiError } from './client'
import type { Genre } from '../types'

export const genresApi = {
  getGenres: async (): Promise<Genre[]> => {
    try {
      const response = await apiClient.get<{ results: Genre[] }>('/genres/')
      return response.data.results
    } catch (error) {
      throw handleApiError(error)
    }
  },

  getGenre: async (id: number): Promise<Genre> => {
    try {
      const response = await apiClient.get<Genre>(`/genres/${id}/`)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },
}

