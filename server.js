const express = require('express');
const app = express();

// Доверяем прокси (Render использует прокси)
app.set('trust proxy', true);

// Обработчик ВСЕХ маршрутов (GET, POST и т.д.)
app.all('*', (req, res) => {
  // --- Собираем всю возможную информацию о клиенте ---
  const clientData = {
    'IP (req.ip)': req.ip,
    'IPs (req.ips)': req.ips,
    'Remote Address': req.connection?.remoteAddress,
    'X-Forwarded-For': req.headers['x-forwarded-for'],
    'User-Agent': req.headers['user-agent'],
    'Языки': req.headers['accept-language'],
    'Метод': req.method,
    'URL': req.originalUrl,
    'Протокол': req.protocol,
    'Хост': req.headers['host'],
    'Referer': req.headers['referer'] || 'нет',
    'Все заголовки': req.headers
  };

  // --- Выводим ВСЁ в консоль сервера (увидишь в логах Render) ---
  console.log('==============================');
  console.log('Новый запрос:');
  console.log(JSON.stringify(clientData, null, 2));
  console.log('==============================');

  // Отправляем простой ответ в браузер
  res.send('<h1>OK</h1><p>Данные выведены в консоль сервера. Проверь логи Render.</p>');
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
