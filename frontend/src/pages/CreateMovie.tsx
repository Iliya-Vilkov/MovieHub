import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { moviesApi } from '../api/movies'
import { genresApi } from '../api/genres'
import { actorsApi } from '../api/actors'
import { useAuth } from '../contexts/AuthContext'
import type { Genre, Actor, ApiError } from '../types'

const CreateMovie = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [rating, setRating] = useState('')
  const [poster, setPoster] = useState<File | null>(null)
  const [selectedGenres, setSelectedGenres] = useState<number[]>([])
  const [selectedActors, setSelectedActors] = useState<number[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [actors, setActors] = useState<Actor[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated) return

    const fetchData = async () => {
      try {
        const [genresData, actorsData] = await Promise.all([
          genresApi.getGenres(),
          actorsApi.getActors(),
        ])
        setGenres(genresData)
        setActors(actorsData)
      } catch (error) {
        console.error('Ошибка загрузки данных:', error)
      }
    }
    fetchData()
  }, [isAuthenticated])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      await moviesApi.createMovie({
        title,
        description,
        release_date: releaseDate,
        genre_ids: selectedGenres,
        actor_ids: selectedActors,
        poster: poster || undefined,
        rating: rating ? Number(rating) : undefined,
      })
      navigate('/movies')
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || 'Ошибка создания фильма')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="text-center py-12">
        <div className="text-2xl font-bold text-gray-900 mb-4">Необходимо войти</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Добавить фильм</h1>

      <div className="card p-8">
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Название фильма *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="input-field"
              placeholder="Введите название фильма"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Описание *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={6}
              className="input-field"
              placeholder="Опишите сюжет фильма..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="releaseDate" className="block text-sm font-medium text-gray-700 mb-2">
                Дата выхода *
              </label>
              <input
                id="releaseDate"
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                required
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-2">
                Рейтинг (0-10)
              </label>
              <input
                id="rating"
                type="number"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                min="0"
                max="10"
                step="0.1"
                className="input-field"
                placeholder="8.5"
              />
            </div>
          </div>

          <div>
            <label htmlFor="poster" className="block text-sm font-medium text-gray-700 mb-2">
              Постер
            </label>
            <input
              id="poster"
              type="file"
              accept="image/*"
              onChange={(e) => setPoster(e.target.files?.[0] || null)}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Жанры *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {genres.map((genre) => (
                <label key={genre.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenres.includes(genre.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedGenres([...selectedGenres, genre.id])
                      } else {
                        setSelectedGenres(selectedGenres.filter((id) => id !== genre.id))
                      }
                    }}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-gray-700">{genre.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Актёры
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
              {actors.map((actor) => (
                <label key={actor.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedActors.includes(actor.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedActors([...selectedActors, actor.id])
                      } else {
                        setSelectedActors(selectedActors.filter((id) => id !== actor.id))
                      }
                    }}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-gray-700">{actor.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Создание...' : 'Создать фильм'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/movies')}
              className="btn-secondary"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateMovie

