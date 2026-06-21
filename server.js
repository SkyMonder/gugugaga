const express = require('express');
const path = require('path');
const app = express();

// Доверяем прокси (Render)
app.set('trust proxy', true);

// Health-check для Render
app.get('/healthx', (req, res) => {
  res.status(200).send('OK');
});

// Раздаём статические файлы из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Логирование данных посетителя при любом запросе
app.all('*', (req, res, next) => {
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

  console.log('==============================');
  console.log('Новый запрос:');
  console.log(JSON.stringify(clientData, null, 2));
  console.log('==============================');

  next();
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
