# NestJS Backend

Современный бэкенд на NestJS, переписанный из FastAPI и MSW моков.

## Установка

```bash
npm install
```

## Запуск

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start
```

Или используйте скрипт:
```bash
./start.sh
```

## API Endpoints

### Auth
- `POST /api/register` - Регистрация пользователя
- `POST /api/login` - Вход пользователя (устанавливает refreshToken в cookie)

### Games
- `GET /api/games` - Список всех игр (требует авторизацию)
- `GET /api/games/:id` - Получить игру по ID (требует авторизацию)
- `POST /api/games` - Создать новую игру (тело: `{ "vsAI": true/false }`)
- `POST /api/games/:id/join` - Присоединиться к игре
- `POST /api/games/:id/move` - Сделать ход (тело: `{ "i": 0, "j": 0 }`)

## Особенности

- Авторизация через Bearer token
- ИИ с алгоритмом минимакс для игры против компьютера
- CORS настроен для http://localhost:5173
- Сервер запускается на порту 3000
