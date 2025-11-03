import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            MovieHub
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/movies" className="text-gray-700 hover:text-primary-600 transition-colors">
              Фильмы
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/favorites" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Избранное
                </Link>
                <Link to="/watchlist" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Список просмотра
                </Link>
                <Link to="/movies/create" className="btn-primary">
                  Добавить фильм
                </Link>
                <Link to="/profile" className="text-gray-700 hover:text-primary-600 transition-colors">
                  {user?.username || 'Профиль'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Войти
                </Link>
                <Link to="/register" className="btn-primary">
                  Регистрация
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

