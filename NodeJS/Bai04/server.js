const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ file tĩnh (CSS, ảnh, ...)
app.use(express.static(path.join(__dirname, 'public')));

// Hàm tiện ích: gửi trang HTML kèm menu điều hướng
function sendPage(res, title, content) {
  res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${title} | Bai04/Bt01</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <header>
        <h1>Bài thực hành Express</h1>
        <nav>
          <a href="/">Trang chủ</a>
          <a href="/about">Giới thiệu</a>
          <a href="/skills">Kỹ năng</a>
          <a href="/hobbies">Sở thích</a>
          <a href="/contact">Liên hệ</a>
        </nav>
      </header>
      <main>
        <h2>${title}</h2>
        ${content}
      </main>
    </body>
    </html>
  `);
}

// 1. Route /
app.get('/', (req, res) => {
  sendPage(res, 'Trang chủ', '<p>Chào mừng đến với ứng dụng Express của tôi.</p>');
});

// 2. Route /about
app.get('/about', (req, res) => {
  sendPage(
    res,
    'Giới thiệu',
    '<p>Đây là bài thực hành xây dựng web với Express Framework.</p><p>Ứng dụng minh họa định tuyến, giao diện cơ bản và xử lý 404.</p>'
  );
});

// 3. Route /skills
app.get('/skills', (req, res) => {
  sendPage(
    res,
    'Kỹ năng',
    `<ul>
      <li>Node.js cơ bản</li>
      <li>Express Framework</li>
      <li>HTML / CSS</li>
      <li>Git & GitHub</li>
      <li>Triển khai ứng dụng lên hosting miễn phí</li>
    </ul>`
  );
});

// 4. Route /hobbies
app.get('/hobbies', (req, res) => {
  sendPage(
    res,
    'Sở thích',
    `<ul>
      <li>Đọc tài liệu công nghệ</li>
      <li>Lập trình web</li>
      <li>Chơi thể thao</li>
      <li>Nghe nhạc</li>
    </ul>`
  );
});

// 5. Route /contact
app.get('/contact', (req, res) => {
  sendPage(
    res,
    'Liên hệ',
    `<p>Email: <a href="mailto:you@example.com">you@example.com</a></p>
     <p>GitHub: <a href="https://github.com/your-username" target="_blank">your-username</a></p>`
  );
});

// 6. Xử lý đường dẫn không tồn tại — HTTP 404
// Middleware này phải đặt SAU tất cả các route ở trên.
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});