const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
const logFile = path.join(logDir, 'access.log');

module.exports = function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - start;
    const line = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${ms}ms)\n`;
    console.log('📝', line.trim());
    fs.appendFile(logFile, line, (err) => {
      if (err) console.error('Lỗi ghi log:', err.message);
    });
  });

  next();
};