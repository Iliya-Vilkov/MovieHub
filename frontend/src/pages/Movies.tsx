import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { moviesApi } from '../api/movies'
import { genresApi } from '../api/genres'
import type { Movie, Genre } from '../types'

const Movies = () => {
  const [movies, setMovies] = useState<Movie[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await genresApi.getGenres()
        setGenres(data)
      } catch (error) {
        console.error('Ошибка загрузки жанров:', error)
      }
    }
    fetchGenres()
  }, [])

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      try {
        const params: { genre?: number; search?: string } = {}
        if (selectedGenre) params.genre = selectedGenre
        if (searchQuery) params.search = searchQuery
        
        const data = await moviesApi.getMovies(params)
        setMovies(data.results)
      } catch (error) {
        console.error('Ошибка загрузки фильмов:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [selectedGenre, searchQuery])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Все фильмы</h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Поиск фильмов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field flex-1"
          />
          
          <select
            value={selectedGenre || ''}
            onChange={(e) => setSelectedGenre(e.target.value ? Number(e.target.value) : null)}
            className="input-field md:w-64"
          >
            <option value="">Все жанры</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-xl text-gray-600">Загрузка...</div>
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Фильмы не найдены
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movies/${movie.id}`}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-80 object-cover"
                />
              ) : (
                <div className="w-full h-80 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400">
                  Нет изображения
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {movie.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                  {movie.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {new Date(movie.release_date).getFullYear()}
                  </span>
                  {movie.rating && (
                    <span className="text-sm font-semibold text-primary-600">
                      ★ {movie.rating}
                    </span>
                  )}
                </div>
                {movie.genres.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {movie.genres.slice(0, 2).map((genre) => (
                      <span
                        key={genre.id}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Movies

