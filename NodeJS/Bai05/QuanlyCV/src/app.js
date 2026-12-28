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

// ============================================
// ROUTE TRANG CHỦ – thông tin API
// ============================================
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'QuanlyCV REST API đang hoạt động',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      getAllTasks: 'GET /api/tasks',
      getTasksByStatus: 'GET /api/tasks?status=completed',
      getTasksByPriority: 'GET /api/tasks?priority=high',
      getTaskById: 'GET /api/tasks/:id',
      createTask: 'POST /api/tasks',
      updateTask: 'PUT /api/tasks/:id',
      deleteTask: 'DELETE /api/tasks/:id'
    }
  });
});

// ============================================
// HEALTH CHECK – dùng cho Render
// ============================================
app.get('/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API đang hoạt động'
  });
});

// ============================================
// ROUTES API
// ============================================
app.use('/api/tasks', taskRoutes);

// ============================================
// 404 – route không tồn tại
// ============================================
app.use((req, res, next) => {
  const error = new Error(
    `Không tìm thấy route: ${req.method} ${req.originalUrl}`
  );
  error.statusCode = 404;
  next(error);
});

// ============================================
// XỬ LÝ LỖI TẬP TRUNG
// ============================================
app.use(errorHandler);

module.exports = app;
