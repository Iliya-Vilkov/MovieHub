# MovieHub Frontend

Современное React приложение для платформы обмена фильмами MovieHub.

## Технологии

- **React 18** - UI библиотека
- **TypeScript** - типизация
- **Vite** - сборщик и dev-сервер
- **React Router** - маршрутизация
- **Tailwind CSS** - стилизация
- **Axios** - HTTP клиент

## Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: http://localhost:3000

### Сборка для production

```bash
npm run build
```

Готовые файлы будут в папке `dist/`

### Просмотр production сборки

```bash
npm run preview
```

## Структура проекта

```
frontend/
├── src/
│   ├── api/              # API клиент и методы
│   ├── components/       # React компоненты
│   ├── contexts/         # React Context провайдеры
│   ├── pages/           # Страницы приложения
│   ├── types/           # TypeScript типы
│   ├── App.tsx          # Главный компонент
│   ├── main.tsx         # Точка входа
│   └── index.css        # Глобальные стили
├── public/              # Статические файлы
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Переменные окружения

Создайте файл `.env` в корне папки `frontend/`:

```env
VITE_API_URL=http://localhost:8000/api
```

## Основные страницы

- `/` - Главная страница с последними фильмами
- `/movies` - Список всех фильмов с фильтрацией
- `/movies/:id` - Детальная страница фильма
- `/movies/create` - Создание нового фильма
- `/login` - Страница входа
- `/register` - Страница регистрации
- `/profile` - Профиль пользователя
- `/favorites` - Избранные фильмы
- `/watchlist` - Список для просмотра

## API

Все API методы находятся в папке `src/api/`:

- `auth.ts` - аутентификация
- `movies.ts` - работа с фильмами
- `genres.ts` - работа с жанрами
- `actors.ts` - работа с актёрами
- `client.ts` - базовый HTTP клиент

## Особенности

- ✅ Адаптивный дизайн (mobile-first)
- ✅ Темная/светлая тема через Tailwind
- ✅ TypeScript для безопасности типов
- ✅ Контекстное управление состоянием
- ✅ Автоматическая авторизация через токены
- ✅ Красивый и современный UI

## Разработка

### Линтинг

```bash
npm run lint
```

### Типы

Все типы определены в `src/types/index.ts` и соответствуют API бэкенда.

