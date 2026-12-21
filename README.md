# Портфолио Артёма Колпакова

Публичный сайт — статическое приложение в `frontend/`. Оно не обращается к Python-бэкенду и к PostgreSQL.

Старый код FastAPI остаётся в `app/` и для нового сайта не используется.

## Локально

```bash
cd frontend
npm ci
npm run dev
```

Сайт открывается на [http://localhost:8084](http://localhost:8084). Сборка: `npm run build`. Просмотр сборки: `npm run preview`, тоже на порту 8084.

## Docker

```bash
docker compose up --build
```

Сайт открывается на [http://localhost:8084](http://localhost:8084).
