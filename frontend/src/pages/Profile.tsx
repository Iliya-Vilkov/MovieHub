import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import type { User } from '../types'

const Profile = () => {
  const { user, loading } = useAuth()
  const [stats, setStats] = useState({ movies: 0, favorites: 0, watchlist: 0 })

  useEffect(() => {
    // Здесь можно загрузить статистику пользователя
    // Пока используем заглушку
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <div className="text-2xl font-bold text-gray-900 mb-4">Необходимо войти</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-8">
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-4xl font-bold text-primary-600">
            {user.username[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{user.username}</h1>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-500 mt-2">
              Участник с {new Date(user.date_joined).toLocaleDateString('ru-RU')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-primary-50 p-6 rounded-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">{stats.movies}</div>
            <div className="text-gray-700">Фильмов добавлено</div>
          </div>
          <div className="bg-red-50 p-6 rounded-lg">
            <div className="text-3xl font-bold text-red-600 mb-2">{stats.favorites}</div>
            <div className="text-gray-700">В избранном</div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.watchlist}</div>
            <div className="text-gray-700">В списке просмотра</div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Информация</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Имя пользователя</span>
              <span className="font-medium">{user.username}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Email</span>
              <span className="font-medium">{user.email}</span>
            </div>
            {user.first_name && (
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Имя</span>
                <span className="font-medium">{user.first_name}</span>
              </div>
            )}
            {user.last_name && (
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Фамилия</span>
                <span className="font-medium">{user.last_name}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

