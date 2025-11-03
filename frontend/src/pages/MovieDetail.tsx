import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { moviesApi } from '../api/movies'
import { useAuth } from '../contexts/AuthContext'
import type { Movie } from '../types'

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return
      try {
        const data = await moviesApi.getMovie(Number(id))
        setMovie(data)
      } catch (err) {
        setError('Фильм не найден')
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [id])

  const handleFavorite = async () => {
    if (!movie || !isAuthenticated) return
    try {
      if (movie.is_favorite) {
        await moviesApi.removeFromFavorites(movie.id)
      } else {
        await moviesApi.addToFavorites(movie.id)
      }
      const updatedMovie = await moviesApi.getMovie(movie.id)
      setMovie(updatedMovie)
    } catch (error) {
      console.error('Ошибка:', error)
    }
  }

  const handleWatchlist = async () => {
    if (!movie || !isAuthenticated) return
    try {
      if (movie.is_in_watchlist) {
        await moviesApi.removeFromWatchlist(movie.id)
      } else {
        await moviesApi.addToWatchlist(movie.id)
      }
      const updatedMovie = await moviesApi.getMovie(movie.id)
      setMovie(updatedMovie)
    } catch (error) {
      console.error('Ошибка:', error)
    }
  }

  const handleDelete = async () => {
    if (!movie || !window.confirm('Вы уверены, что хотите удалить этот фильм?')) return
    try {
      await moviesApi.deleteMovie(movie.id)
      navigate('/movies')
    } catch (error) {
      console.error('Ошибка:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="text-center py-12">
        <div className="text-2xl font-bold text-gray-900 mb-4">{error || 'Фильм не найден'}</div>
        <Link to="/movies" className="btn-primary">
          Вернуться к списку фильмов
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="card overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            {movie.poster ? (
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-96 md:h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400">
                Нет изображения
              </div>
            )}
          </div>
          
          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl font-bold text-gray-900">{movie.title}</h1>
              {movie.rating && (
                <div className="text-3xl font-bold text-primary-600">
                  ★ {movie.rating}
                </div>
              )}
            </div>

            <div className="mb-6 space-y-2">
              <p className="text-gray-600">
                <span className="font-semibold">Дата выхода:</span>{' '}
                {new Date(movie.release_date).toLocaleDateString('ru-RU')}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Автор:</span>{' '}
                <Link to={`/users/${movie.author.id}`} className="text-primary-600 hover:underline">
                  {movie.author.username}
                </Link>
              </p>
            </div>

            {movie.genres.length > 0 && (
              <div className="mb-6">
                <p className="font-semibold text-gray-900 mb-2">Жанры:</p>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.actors.length > 0 && (
              <div className="mb-6">
                <p className="font-semibold text-gray-900 mb-2">Актёры:</p>
                <div className="flex flex-wrap gap-2">
                  {movie.actors.map((actor) => (
                    <span
                      key={actor.id}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {actor.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-3 text-gray-900">Описание</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {movie.description}
              </p>
            </div>

            {isAuthenticated && (
              <div className="flex gap-4 pt-6 border-t">
                <button
                  onClick={handleFavorite}
                  className={`btn-primary ${
                    movie.is_favorite
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {movie.is_favorite ? '❤️ Удалить из избранного' : '🤍 Добавить в избранное'}
                </button>
                <button
                  onClick={handleWatchlist}
                  className={`btn-primary ${
                    movie.is_in_watchlist
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {movie.is_in_watchlist ? '✓ В списке просмотра' : '+ Добавить в список просмотра'}
                </button>
                {movie.author.username === movie.author.username && (
                  <>
                    <Link to={`/movies/${movie.id}/edit`} className="btn-secondary">
                      Редактировать
                    </Link>
                    <button onClick={handleDelete} className="btn-secondary bg-red-100 text-red-700 hover:bg-red-200">
                      Удалить
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail

