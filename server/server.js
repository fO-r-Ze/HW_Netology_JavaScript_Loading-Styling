const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DELAY_MS = 3000; // Задержка в 3 секунды для демонстрации лоадера

// Разрешаем запросы с GitHub Pages и localhost
app.use(cors({
  origin: '*', // Для учебного задания можно разрешить всем
  credentials: true
}));

// Middleware искусственной задержки
app.use((req, res, next) => {
  setTimeout(next, DELAY_MS);
});

// Эндпоинт с данными
app.get('/api/data', (req, res) => {
  res.json({
    status: 'ok',
    data: [
      { id: 1, title: 'Новость 1', text: 'Текст первой новости' },
      { id: 2, title: 'Новость 2', text: 'Текст второй новости' },
      { id: 3, title: 'Новость 3', text: 'Текст третьей новости' }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});