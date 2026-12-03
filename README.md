# React + Vite + TypeScript + Go API

Небольшой frontend-шаблон для подключения к Go API с регистрацией, логином и проверкой сессионных эндпоинтов.

## Стек

- React
- Vite
- TypeScript
- Fetch API
- Vite proxy для разработки

## Возможности

- Подключение к Go API через `/api`
- Регистрация пользователя
- Логин пользователя
- Проверка сессии через `/session-demo`
- Получение защищённых данных через `/protected-data`
- Отправка запросов с `credentials: "include"` для работы с cookie

## Требования

- Node.js
- npm
- Запущенный Go API на `http://localhost:8080`

## Запуск проекта

Установить зависимости:

```bash
npm install
