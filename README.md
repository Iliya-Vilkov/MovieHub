# MovieHub - Социальная платформа для обмена фильмами

[![Python](https://img.shields.io/badge/Python-3.12+-blue.svg)](https://python.org)
[![Django](https://img.shields.io/badge/Django-5.2.7-green.svg)](https://djangoproject.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue.svg)](https://postgresql.org)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org)
[![Docker](https://img.shields.io/badge/Docker-20+-blue.svg)](https://docker.com)

## Описание

**MovieHub** — это веб-приложение для публикации и обмена информацией о фильмах и сериалах. Пользователи могут создавать аккаунты, публиковать описания фильмов, добавлять их в избранное, подписываться на других авторов и составлять списки для просмотра.

### Основные возможности

- **Регистрация и авторизация пользователей**
- **Создание, редактирование и удаление описаний фильмов**
- **Система жанров для категоризации фильмов**
- **Избранные фильмы**
- **Подписки на авторов**
- **Список для просмотра (Watchlist)**
- **Поиск фильмов по актёрам и жанрам**
- **Рейтинги фильмов**
- **Комментарии к фильмам**
- **Адаптивный интерфейс**

## Архитектура проекта

```
MovieHub/
├── backend/                     # Django REST API
│   └── moviehub_backend/
│       ├── api/              # API приложение (views, serializers, filters, permissions)
│       ├── users/            # Приложение пользователей
│       ├── movies/           # Приложение фильмов
│       ├── actors/           # Приложение актёров
│       ├── genres/            # Приложение жанров
│       ├── favorites/       # Приложение избранного
│       ├── watchlist/      # Приложение списка для просмотра
│       └── subscriptions/  # Приложение подписок
├── frontend/               # React приложение
├── infra/                  # Nginx конфигурация
└── data/                   # Данные для загрузки
```

## Технологический стек

### Backend
- **Python 3.12+**
- **Django 5.2.7** - веб-фреймворк
- **Django REST Framework 3.16.1** - API
- **PostgreSQL** - база данных
- **psycopg2-binary** - адаптер PostgreSQL
- **python-dotenv** - управление переменными окружения
- **django-filter** - фильтрация данных
- **Djoser** - аутентификация

### Frontend
- **React 18+**
- **JavaScript ES6+**
- **CSS3**
- **HTML5**

### DevOps
- **Docker & Docker Compose**
- **Nginx** - веб-сервер
- **Git** - система контроля версий

## Быстрый старт

### Предварительные требования

- Docker и Docker Compose
- Git

### 1. Клонирование репозитория

```bash
git clone https://github.com/yourusername/MovieHub.git
cd MovieHub
```

### 2. Запуск с Docker

```bash
# Запуск всех сервисов
docker-compose up --build
```

### 3. Доступ к приложению

- **Фронтенд**: http://localhost
- **API документация**: http://localhost/api/docs/
- **Админка**: http://localhost/admin/

### 4. Создание суперпользователя

```bash
# Войти в контейнер backend
docker-compose exec backend bash

# Создать суперпользователя
python manage.py createsuperuser
```

## Разработка

### Локальная разработка (без Docker)

#### Backend

1. **Установка зависимостей**

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/macOS
# или
venv\Scripts\activate     # Windows

pip install -r moviehub_backend/requirements.txt
```

2. **Настройка базы данных**

```bash
# Установите PostgreSQL и создайте базу данных
# Создайте файл .env в папке moviehub_backend/
cp env.example .env

# Отредактируйте .env файл с вашими настройками БД
```

3. **Применение миграций**

```bash
cd moviehub_backend
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

#### Frontend

```bash
cd frontend
npm install
npm start
```

### Переменные окружения

Создайте файл `.env` в папке `backend/moviehub_backend/`:

```env
# Django settings
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# PostgreSQL Database settings
POSTGRES_DB=moviehub_db
POSTGRES_USER=moviehub_user
POSTGRES_PASSWORD=your-password-here
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
```

## API Документация

### Основные endpoints

#### Пользователи
- `GET /api/users/` - список пользователей
- `POST /api/users/` - регистрация пользователя
- `GET /api/users/me/` - текущий пользователь
- `GET /api/users/{id}/` - профиль пользователя
- `GET /api/users/subscriptions/` - мои подписки
- `POST /api/users/{id}/subscribe/` - подписаться на пользователя
- `DELETE /api/users/{id}/subscribe/` - отписаться от пользователя

#### Фильмы
- `GET /api/movies/` - список фильмов
- `POST /api/movies/` - создание фильма
- `GET /api/movies/{id}/` - получение фильма
- `PATCH /api/movies/{id}/` - обновление фильма
- `DELETE /api/movies/{id}/` - удаление фильма

#### Актёры
- `GET /api/actors/` - список актёров
- `GET /api/actors/{id}/` - получение актёра

#### Жанры
- `GET /api/genres/` - список жанров
- `GET /api/genres/{id}/` - получение жанра

#### Избранное
- `POST /api/movies/{id}/favorite/` - добавить в избранное
- `DELETE /api/movies/{id}/favorite/` - удалить из избранного

#### Список для просмотра
- `POST /api/movies/{id}/watchlist/` - добавить в список для просмотра
- `DELETE /api/movies/{id}/watchlist/` - удалить из списка для просмотра

## База данных

### Основные модели

- **User** - пользователи системы
- **Movie** - фильмы
- **Actor** - актёры
- **Genre** - жанры для категоризации
- **MovieActor** - связь фильма с актёрами
- **Favorite** - избранные фильмы
- **Watchlist** - список для просмотра
- **Subscription** - подписки на пользователей

## Лицензия

Этот проект распространяется под лицензией MIT.

## Авторы

Разработано для демонстрации навыков разработки.

---

Если этот проект был полезен, поставьте звезду!

