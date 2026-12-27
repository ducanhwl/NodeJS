const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== View engine =====
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// ===== Static files =====
app.use(express.static(path.join(__dirname, 'public')));

// ===== Body parser =====
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ===== Logger middleware =====
app.use(logger);

// ===== Routes =====
app.get('/', (req, res) => res.redirect('/books'));
app.use('/books', bookRoutes);

// ===== 404 handler =====
app.use((req, res, next) => {
  const err = new Error(`Không tìm thấy trang ${req.originalUrl}`);
  err.status = 404;
  next(err);
});

// ===== Error handler =====
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});