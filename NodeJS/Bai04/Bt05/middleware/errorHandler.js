module.exports = function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Đã xảy ra lỗi không mong muốn';

  console.error(`❌ [ERROR ${status}] ${req.method} ${req.originalUrl} → ${message}`);

  res.status(status).render('error', {
    title: `${status} - Lỗi`,
    status,
    message
  });
};