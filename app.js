const express = require('express');
const path = require('path');

const app = express();
const startedAt = Date.now();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/info', (req, res) => {
  res.json({
    mensaje: 'Hola Mundo',
    node: process.version,
    uptime: Math.floor((Date.now() - startedAt) / 1000),
    entorno: process.env.NODE_ENV || 'development',
    commit: (process.env.COMMIT_SHA || 'none').slice(0, 7)
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;



