// bai07.js
const http = require('http');
const { URL } = require('url');

const PORT = 3001;

const server = http.createServer((req, res) => {
  // Tạo đối tượng URL từ request
  const baseUrl = `http://${req.headers.host || 'localhost'}`;
  const url = new URL(req.url, baseUrl);
  const pathname = url.pathname;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  // ---------- /hello?name=... ----------
  if (pathname === '/hello') {
    const name = url.searchParams.get('name');
    if (!name || name.trim() === '') {
      res.statusCode = 400;
      return res.end('Lỗi: Thiếu tham số "name" hoặc giá trị rỗng.');
    }
    res.statusCode = 200;
    return res.end(`Xin chào ${name}`);
  }

  // ---------- /sum?a=..&b=.. ----------
  if (pathname === '/sum') {
    const a = url.searchParams.get('a');
    const b = url.searchParams.get('b');

    if (a === null || b === null || a.trim() === '' || b.trim() === '') {
      res.statusCode = 400;
      return res.end('Lỗi: Thiếu tham số "a" hoặc "b".');
    }

    const numA = Number(a);
    const numB = Number(b);

    if (Number.isNaN(numA) || Number.isNaN(numB)) {
      res.statusCode = 400;
      return res.end('Lỗi: "a" và "b" phải là số hợp lệ.');
    }

    res.statusCode = 200;
    return res.end(`Tổng = ${numA + numB}`);
  }

  // ---------- Trang chủ ----------
  if (pathname === '/') {
    res.statusCode = 200;
    return res.end(
      'Server đang chạy. Thử: /hello?name=Minh hoặc /sum?a=10&b=20'
    );
  }

  // ---------- 404 ----------
  res.statusCode = 404;
  res.end('Lỗi: Đường dẫn không tồn tại.');
});

server.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
  console.log(`   - http://localhost:${PORT}/hello?name=Minh`);
  console.log(`   - http://localhost:${PORT}/sum?a=10&b=20`);
});