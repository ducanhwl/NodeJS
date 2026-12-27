# Bai04/Bt01 — Web với Express Framework

Ứng dụng Express gồm 5 route (`/`, `/about`, `/skills`, `/hobbies`, `/contact`),
giao diện HTML/CSS có menu điều hướng, xử lý 404 và triển khai trên Render.


---

##  Mô tả các khối code

###  `package.json`

| Khối | Vai trò |
|---|---|
| `"main": "server.js"` | File khởi động chính |
| `"scripts.start"` | Lệnh `npm start` → `node server.js` (dùng được cả local & Render) |
| `"dependencies"` | Khai báo Express để `npm install` cài đặt |

###  `server.js`

**Khối 1 — Khởi tạo**

```js
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
```

- Nạp Express và module `path` (xử lý đường dẫn an toàn đa nền tảng).
- Tạo instance `app`.
- `PORT` ưu tiên biến môi trường (Render cấp), fallback 3000 khi chạy local.

**Khối 2 — Phục vụ file tĩnh**

```js
app.use(express.static(path.join(__dirname, 'public')));
```

- Middleware cho phép truy cập `/style.css`, `/404.html`… trực tiếp từ thư mục `public/` mà không cần khai báo route riêng.

**Khối 3 — Hàm dựng trang dùng chung**

```js
function sendPage(res, title, content) { ... }
```

- Nhận `title` và `content`, ghép vào template HTML chung (có `<nav>` menu 5 link + `<link>` CSS).
- Tránh lặp HTML ở 5 route.

**Khối 4 — 5 route chính**

```js
app.get('/',        (req, res) => sendPage(res, 'Trang chủ',  '...'));
app.get('/about',   (req, res) => sendPage(res, 'Giới thiệu', '...'));
app.get('/skills',  (req, res) => sendPage(res, 'Kỹ năng',    '...'));
app.get('/hobbies', (req, res) => sendPage(res, 'Sở thích',   '...'));
app.get('/contact', (req, res) => sendPage(res, 'Liên hệ',    '...'));
```

- Mỗi route là một `GET` handler, trả về HTTP 200 + HTML qua `sendPage`.

**Khối 5 — Xử lý 404 (đặt CUỐI CÙNG)**

```js
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});
```

- Middleware không có path → khớp mọi request chưa được xử lý.
- **Bắt buộc đặt sau tất cả route**; nếu đặt trước sẽ chặn các route khác.
- Trả HTTP status 404 + file `404.html`.

**Khối 6 — Lắng nghe cổng**

```js
app.listen(PORT, () => console.log(`Server đang chạy tại http://localhost:${PORT}`));
```

- Khởi động server và in thông báo khi sẵn sàng.

###  `public/style.css`

| Nhóm selector | Vai trò |
|---|---|
| `*` | Reset margin/padding, `box-sizing: border-box` |
| `body` | Font hệ thống, nền xám nhạt, giãn dòng 1.6 |
| `header`, `header h1` | Banner nền tối, chữ trắng, căn giữa |
| `nav`, `nav a`, `nav a:hover` | Menu Flexbox, hover đổi nền + chữ trắng |
| `main`, `main h2`, `main ul/li` | Khối nội dung giữa trang, bo góc, đổ bóng |
| `a` | Màu link xanh dương |

###  `public/404.html`

- Cùng `<header>` + `<nav>` với các trang khác (đồng bộ giao diện).
- `<main>` hiển thị thông báo "404 — Không tìm thấy trang" + link quay về `/`.
- Dùng chung `style.css` qua `<link rel="stylesheet" href="/style.css">`.

---