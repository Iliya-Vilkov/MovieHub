import apiClient, { handleApiError } from './client'
import type { Movie } from '../types'

interface MoviesResponse {
  count: number
  next: string | null
  previous: string | null
  results: Movie[]
}

export const moviesApi = {
  getMovies: async (params?: {
    search?: string
    genre?: number
    actor?: number
    page?: number
  }): Promise<MoviesResponse> => {
    try {
      const response = await apiClient.get<MoviesResponse>('/movies/', { params })
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  getMovie: async (id: number): Promise<Movie> => {
    try {
      const response = await apiClient.get<Movie>(`/movies/${id}/`)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  createMovie: async (movieData: {
    title: string
    description: string
    release_date: string
    genre_ids: number[]
    actor_ids: number[]
    poster?: File
    rating?: number
  }): Promise<Movie> => {
    try {
      const formData = new FormData()
      formData.append('title', movieData.title)
      formData.append('description', movieData.description)
      formData.append('release_date', movieData.release_date)
      movieData.genre_ids.forEach((id) => formData.append('genres', id.toString()))
      movieData.actor_ids.forEach((id) => formData.append('actors', id.toString()))
      if (movieData.poster) {
        formData.append('poster', movieData.poster)
      }
      if (movieData.rating) {
        formData.append('rating', movieData.rating.toString())
      }

      const response = await apiClient.post<Movie>('/movies/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  updateMovie: async (
    id: number,
    movieData: Partial<{
      title: string
      description: string
      release_date: string
      genre_ids: number[]
      actor_ids: number[]
      poster?: File
      rating?: number
    }>
  ): Promise<Movie> => {
    try {
      const formData = new FormData()
      if (movieData.title) formData.append('title', movieData.title)
      if (movieData.description) formData.append('description', movieData.description)
      if (movieData.release_date) formData.append('release_date', movieData.release_date)
      if (movieData.genre_ids) {
        movieData.genre_ids.forEach((id) => formData.append('genres', id.toString()))
      }
      if (movieData.actor_ids) {
        movieData.actor_ids.forEach((id) => formData.append('actors', id.toString()))
      }
      if (movieData.poster) {
        formData.append('poster', movieData.poster)
      }
      if (movieData.rating) {
        formData.append('rating', movieData.rating.toString())
      }

      const response = await apiClient.patch<Movie>(`/movies/${id}/`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  deleteMovie: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/movies/${id}/`)
    } catch (error) {
      throw handleApiError(error)
    }
  },

  addToFavorites: async (id: number): Promise<void> => {
    try {
      await apiClient.post(`/movies/${id}/favorite/`)
    } catch (error) {
      throw handleApiError(error)
    }
  },

  removeFromFavorites: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/movies/${id}/favorite/`)
    } catch (error) {
      throw handleApiError(error)
    }
  },

  addToWatchlist: async (id: number): Promise<void> => {
    try {
      await apiClient.post(`/movies/${id}/watchlist/`)
    } catch (error) {
      throw handleApiError(error)
    }
  },

  removeFromWatchlist: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/movies/${id}/watchlist/`)
    } catch (error) {
      throw handleApiError(error)
    }
  },
}

