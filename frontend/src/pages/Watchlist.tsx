import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { moviesApi } from '../api/movies'
import { useAuth } from '../contexts/AuthContext'
import type { Movie } from '../types'

const Watchlist = () => {
  const { isAuthenticated } = useAuth()
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) return

    const fetchWatchlist = async () => {
      try {
        const data = await moviesApi.getMovies()
        const watchlist = data.results.filter((movie) => movie.is_in_watchlist)
        setMovies(watchlist)
      } catch (error) {
        console.error('Ошибка загрузки списка просмотра:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchWatchlist()
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div className="text-center py-12">
        <div className="text-2xl font-bold text-gray-900 mb-4">Необходимо войти</div>
        <Link to="/login" className="btn-primary">
          Войти
        </Link>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Список для просмотра</h1>

      {movies.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-xl text-gray-500 mb-4">Ваш список просмотра пуст</div>
          <Link to="/movies" className="btn-primary">
            Найти фильмы
          </Link>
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
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Watchlist

