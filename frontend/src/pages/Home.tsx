import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { moviesApi } from '../api/movies'
import type { Movie } from '../types'

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await moviesApi.getMovies({ page: 1 })
        setMovies(data.results.slice(0, 6))
      } catch (error) {
        console.error('Ошибка загрузки фильмов:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-12 mb-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-4">
            Добро пожаловать в MovieHub
          </h1>
          <p className="text-xl mb-8 text-primary-100">
            Откройте для себя лучшие фильмы, делитесь своими впечатлениями и
            находите новые захватывающие истории
          </p>
          <Link to="/movies" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">
            Смотреть все фильмы
          </Link>
        </div>
      </div>

      {/* Recent Movies */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Последние фильмы</h2>
          <Link
            to="/movies"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Смотреть все →
          </Link>
        </div>

        {movies.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Пока нет фильмов. Будьте первым, кто добавит фильм!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-400">
                    Нет изображения
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {movie.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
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
    </div>
  )
}

export default Home

