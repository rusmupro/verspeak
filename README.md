# VERSPEAK

Сайт VERSPEAK — многоязычной платформы синхронного перевода для онлайн-, офлайн- и гибридных мероприятий.

Фронтенд написан на **React + Vite + Tailwind CSS**. Данные, ИИ-ассистент и отправка заявок работают через hosted-бэкенд **Base44** (`verspeak.base44.app`).

## Локальный запуск

Требуется Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Откройте адрес, который выведет Vite (обычно `http://localhost:5173`).

## Переменные окружения

| Переменная | Назначение |
| --- | --- |
| `VITE_BASE44_APP_ID` | Публичный ID приложения Base44 |
| `VITE_BASE44_APP_BASE_URL` | Абсолютный URL hosted-бэкенда Base44, например `https://verspeak.base44.app` |
| `VITE_GOOGLE_SITE_VERIFICATION` | Необязательный код подтверждения Google Search Console |
| `VITE_YANDEX_VERIFICATION` | Необязательный код подтверждения Яндекс.Вебмастера |

Vite встраивает переменные `VITE_*` в клиентскую сборку, поэтому не храните в них секреты.

Секреты серверных функций Base44 (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) задаются в разделе **Secrets / Environment variables** проекта Base44. В репозитории хранится только пример без значений.

## Сборка

```bash
npm ci
npm run build
```

Готовые статические файлы появятся в `dist/`. Для публикации на Timeweb Cloud App Platform используется:

- команда сборки: `npm run build`
- директория сборки: `dist`
- Node.js: 20 LTS или новее
- переменные: `VITE_BASE44_APP_ID`, `VITE_BASE44_APP_BASE_URL`

Маршрутизация SPA (`/PrivacyPolicy`, `/Blog`, `/Admin` и др.) обрабатывается хостингом с отдачей `index.html` для клиентских маршрутов.

## Заявки с сайта

Формы в футере, на главной, в AI-помощнике, на странице демо и в квизе отправляют обращения в общий центр заявок CALLONE (`POST https://callone.online/api/public/contact`, проект `verspeak`). Владелец получает их в личном Telegram-боте `@musin_agent` вместе с заявками CALLONE и PARAHUB. Адрес можно переопределить публичной build-переменной `VITE_LEAD_CENTER_URL`; токенов в браузере нет.

## Структура

```text
src/                 React-приложение, страницы, компоненты, стили
src/api/             Клиент Base44 SDK
src/lib/             Конфигурация, авторизация, утилиты
base44/functions/    Исходники serverless-функций Base44 (Deno)
base44/entities/     Схема сущности QuizPricing
```

## Безопасность

Не коммитьте `.env`, `.env.local`, токены и ключи. Если секрет попал в архив или историю переписки, смените его у провайдера (для Telegram — через `@BotFather`) и только после этого публикуйте проект.
