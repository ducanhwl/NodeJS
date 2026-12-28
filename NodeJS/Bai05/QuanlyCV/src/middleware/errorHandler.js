const errorHandler = (err, req, res, next) => {
  // Log gọn trên production, chi tiết trên development
  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  } else {
    console.error(`[${err.statusCode || 500}] ${err.message}`);
  }

  // JSON không hợp lệ
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'JSON không hợp lệ'
    });
  }

  // ID hoặc ngày không đúng định dạng
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'ID hoặc dữ liệu không đúng định dạng'
    });
  }

  // Lỗi validation của Mongoose
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((item) => item.message);

    return res.status(400).json({
      success: false,
      message: 'Dữ liệu không hợp lệ',
      errors
    });
  }

  // Lỗi trùng dữ liệu
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu bị trùng lặp'
    });
  }

  // Mặc định
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ'
  });
};

module.exports = errorHandler;
