const express = require('express');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const animalRoutes = require('./routes/animals.routes');
const logger = require('./middlewares/logger');

const app = express();
const PORT = 3000;

// Security headers
app.use(helmet());

// Rate limiting — max 100 requests per 15 minutes per IP
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Слишком много запросов, попробуйте позже' }
});
app.use('/api/', limiter);

// Body parsers with size limits
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Request logger
app.use(logger);

// API routes
app.use('/api/animals', animalRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Страница не найдена' });
});

// Global error handler — prevents stack trace leaks
app.use((err, req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});