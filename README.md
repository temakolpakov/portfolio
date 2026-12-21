# Портфолио Артёма Колпакова — журнальный вариант

Публичный сайт — статическое приложение в `frontend/`. Оно не обращается к Python-бэкенду и к PostgreSQL.

Старый код FastAPI остаётся в `app/` и для нового сайта не используется.

## Локально

```bash
cd frontend
npm ci
npm run dev
```

Сервер разработки и предпросмотра запускается на [http://localhost:8082](http://localhost:8082).

Сборка: `npm run build`. Просмотр сборки: `npm run preview`.

## Docker

```bash
docker compose up --build
```

Сайт открывается на [http://localhost:8082](http://localhost:8082).
