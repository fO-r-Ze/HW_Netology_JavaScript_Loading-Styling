# Loading Styling

Виджет с имитацией загрузки данных (Skeleton Screen) и кэшированием статики через Service Worker. Клиент собирается через Webpack и публикуется на GitHub Pages, серверная часть (эмуляция задержки) размещена на Render.

[![Deploy client to GitHub Pages](https://github.com/fO-r-Ze/HW_Netology_JavaScript_Loading-Styling/actions/workflows/deploy.yml/badge.svg)](https://github.com/fO-r-Ze/HW_Netology_JavaScript_Loading-Styling/actions/workflows/deploy.yml)

- **GitHub Pages:** https://fO-r-Ze.github.io/HW_Netology_JavaScript_Loading-Styling/
- **API (Render):** https://hw-netology-javascript-loading-styling.onrender.com/api/data

## Возможности

- **Skeleton Screen:** имитация структуры контента с пульсацией до момента получения данных.
- **Graceful Degradation:** при ошибке сети или сервера скелетон плавно затухает, появляется сообщение об ошибке.
- **Кэширование:** Service Worker (Workbox) кэширует HTML, CSS и JS, позволяя интерфейсу загружаться без интернета.
- **Имитация задержки:** сервер на Express искусственно задерживает ответ на 3 секунды для демонстрации лоадера.

## Запуск локально

Сервер (терминал 1):
```bash
cd server
npm install
npm start          # http://localhost:3000
```
Клиент (терминал 2):
```bash
cd client
npm install
npm start          # http://localhost:8080
```