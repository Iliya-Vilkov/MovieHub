export interface User {
  id: number
  email: string
  username: string
  first_name?: string
  last_name?: string
  avatar?: string
  date_joined: string
}

export interface Movie {
  id: number
  title: string
  description: string
  poster?: string
  release_date: string
  rating?: number
  genres: Genre[]
  actors: Actor[]
  author: User
  created_at: string
  updated_at: string
  is_favorite?: boolean
  is_in_watchlist?: boolean
}

export interface Actor {
  id: number
  name: string
  bio?: string
  photo?: string
  birth_date?: string
}

export interface Genre {
  id: number
  name: string
  description?: string
}

export interface AuthResponse {
  auth_token: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

