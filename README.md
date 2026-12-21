# Портфолио Артёма Колпакова

Публичный сайт — статическое приложение в `frontend/`. Оно не обращается к Python-бэкенду и к PostgreSQL.

Старый код FastAPI остаётся в `app/` и для нового сайта не используется.

## Вариант «Воздушная почта»

Запустите один из вариантов ниже и откройте [http://localhost:8087](http://localhost:8087).

### Локально

```bash
cd frontend
npm ci
npm run dev
```

Сборка: `npm run build`. Проверка кода: `npm run lint`.
Чтобы посмотреть сборку, остановите сервер разработки и запустите `npm run preview`.

### Docker

```bash
docker compose up --build
```
