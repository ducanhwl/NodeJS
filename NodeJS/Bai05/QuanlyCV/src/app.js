const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Health check cho Render
app.get('/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API đang hoạt động'
  });
});

app.use('/api/tasks', taskRoutes);

// Route không tồn tại
app.use((req, res, next) => {
  const error = new Error(`Không tìm thấy route: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);

module.exports = app;