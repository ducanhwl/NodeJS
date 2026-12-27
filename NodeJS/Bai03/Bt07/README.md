#  README – `bai07.js`

##  Tổng quan

`bai07.js` là một ứng dụng **HTTP server** viết bằng **Node.js** (không dùng framework), minh họa cách:


```
✅ Server đang chạy tại http://localhost:3001
   - http://localhost:3001/hello?name=Minh
   - http://localhost:3001/sum?a=10&b=20
```

Sau đó mở trình duyệt hoặc dùng `curl` để kiểm tra:

```bash
curl "http://localhost:3001/hello?name=Minh"
curl "http://localhost:3001/sum?a=10&b=20"
curl "http://localhost:3001/hello"          # → 400
curl "http://localhost:3001/sum?a=abc&b=5"  # → 400
curl "http://localhost:3001/unknown"        # → 404
```

---

##  Giải thích chi tiết từng dòng code

### 1. Khai báo module và hằng số

```js
const http = require('http');
const { URL } = require('url');

const PORT = 3001;
```

- `require('http')`: import module **http** có sẵn của Node.js để tạo server.
- `const { URL } = require('url')`: destructuring lấy class **URL** từ module `url`. Class này giúp phân tích URL và đọc query string một cách tiện lợi (`url.searchParams`).
- `PORT = 3001`: cổng server lắng nghe.

---

### 2. Tạo HTTP server

```js
const server = http.createServer((req, res) => {
```

- `http.createServer(callback)`: tạo server, callback được gọi **mỗi khi có request** tới.
- `req` (request): chứa thông tin request (method, url, headers, body...).
- `res` (response): dùng để ghi phản hồi trả về client.

---

### 3. Phân tích URL của request

```js
const baseUrl = `http://${req.headers.host || 'localhost'}`;
const url = new URL(req.url, baseUrl);
const pathname = url.pathname;
```

- `baseUrl`: ghép scheme `http://` với header `Host` của request để tạo URL gốc. Nếu không có header `Host`, fallback về `localhost`.
- `new URL(req.url, baseUrl)`: tạo đối tượng URL đầy đủ. `req.url` thường chỉ là phần đường dẫn + query (ví dụ `/hello?name=Minh`), nên cần `baseUrl` làm base để parse.
- `pathname`: phần đường dẫn không gồm query string (ví dụ `/hello`, `/sum`, `/`).

---

### 4. Thiết lập header phản hồi

```js
res.setHeader('Content-Type', 'text/html; charset=utf-8');
```

- Khai báo kiểu nội dung là HTML, sử dụng UTF-8 để hiển thị tiếng Việt có dấu đúng cách.

---

### 5. Endpoint `/hello?name=...`

```js
if (pathname === '/hello') {
  const name = url.searchParams.get('name');
  if (!name || name.trim() === '') {
    res.statusCode = 400;
    return res.end('Lỗi: Thiếu tham số "name" hoặc giá trị rỗng.');
  }
  res.statusCode = 200;
  return res.end(`Xin chào ${name}`);
}
```

- `url.searchParams.get('name')`: lấy giá trị tham số `name` từ query string.
- Nếu không có `name` hoặc chỉ toàn khoảng trắng → trả **400 Bad Request** kèm thông báo lỗi.
- Ngược lại, trả **200 OK** với lời chào `Xin chào <name>`.
- `res.end(...)`: ghi nội dung và kết thúc phản hồi.

---

### 6. Endpoint `/sum?a=..&b=..`

```js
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
```

- Lấy giá trị `a` và `b` từ query string.
- **Validate 1 – Thiếu tham số**: nếu `a` hoặc `b` là `null` (không tồn tại) hoặc chuỗi rỗng/toàn khoảng trắng → **400**.
- **Chuyển kiểu**: `Number(a)`, `Number(b)` ép sang số.
- **Validate 2 – Không phải số**: nếu kết quả là `NaN` (ví dụ `"abc"`) → **400**.
- Nếu hợp lệ → trả **200** kèm `Tổng = <a + b>`.

---

### 7. Endpoint trang chủ `/`

```js
if (pathname === '/') {
  res.statusCode = 200;
  return res.end(
    'Server đang chạy. Thử: /hello?name=Minh hoặc /sum?a=10&b=20'
  );
}
```

- Trả về thông báo hướng dẫn sử dụng nhanh cho người dùng khi truy cập root.

---

### 8. Xử lý 404 – đường dẫn không tồn tại

```js
res.statusCode = 404;
res.end('Lỗi: Đường dẫn không tồn tại.');
```

- Nếu không khớp bất kỳ `pathname` nào ở trên → trả **404 Not Found**.

---

### 9. Khởi động server

```js
server.listen(PORT, () => {
  console.log(` Server đang chạy tại http://localhost:${PORT}`);
  console.log(`   - http://localhost:${PORT}/hello?name=Minh`);
  console.log(`   - http://localhost:${PORT}/sum?a=10&b=20`);
});
```

- `server.listen(PORT, callback)`: bắt đầu lắng nghe request trên cổng 3001.
- Callback chỉ chạy **một lần** khi server đã khởi động xong, dùng để in hướng dẫn.

---

