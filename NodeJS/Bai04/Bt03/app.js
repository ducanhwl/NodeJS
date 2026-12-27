
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || 'admin123';
const LOG_FILE = path.join(__dirname, 'logs.txt');

// ============================================================
// CẤU HÌNH CHUNG
// ============================================================
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('trust proxy', 1); // Đọc IP thật khi deploy sau proxy

// ============================================================
// BỘ NHỚ GIÁM SÁT (Monitoring Store)
// ============================================================
const monitor = {
  totalRequests: 0,
  startTime: Date.now(),
  recentLogs: [],          // 100 log gần nhất
  pathCount: {},           // /  → 5, /news → 3, ...
  methodCount: {},         // GET → 10, POST → 2, ...
  statusCount: { 200: 0, 403: 0, 404: 0, 500: 0 },
  responseTimes: []        // Mảng ms để tính trung bình
};

const MAX_LOGS = 100;

// ============================================================
// MIDDLEWARE #1 — GHI NHẬT KÝ
// Ghi: thời gian, phương thức HTTP, đường dẫn truy cập
// ============================================================
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const startAt = Date.now();

  // 1) In ra console (quan sát Server Logs)
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl} — IP: ${req.ip}`);

  // 2) Ghi log khi response kết thúc (để biết status + thời gian)
  res.on('finish', () => {
    const duration = Date.now() - startAt;
    const entry = {
      time: timestamp,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration,
      ip: req.ip
    };

    // Lưu vào bộ nhớ giám sát
    monitor.recentLogs.unshift(entry);
    if (monitor.recentLogs.length > MAX_LOGS) monitor.recentLogs.pop();

    // Ghi file logs.txt (bỏ qua nếu host không cho ghi)
    try {
      fs.appendFileSync(
        LOG_FILE,
        `[${timestamp}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)\n`
      );
    } catch (_) { /* ignore */ }

    // In thông tin phản hồi
    console.log(`    ↳ ${res.statusCode} · ${duration}ms`);
  });

  next();
});

// ============================================================
// MIDDLEWARE #2 — ĐẾM SỐ LƯỢNG YÊU CẦU + THU THẬP SỐ LIỆU
// ============================================================
app.use((req, res, next) => {
  monitor.totalRequests += 1;

  // Đếm theo path (bỏ query string để gộp)
  const basePath = req.path;
  monitor.pathCount[basePath] = (monitor.pathCount[basePath] || 0) + 1;

  // Đếm theo method
  monitor.methodCount[req.method] = (monitor.methodCount[req.method] || 0) + 1;

  // Truyền số yêu cầu hiện tại xuống view
  res.locals.requestCount = monitor.totalRequests;

  console.log(` Tổng số yêu cầu: ${monitor.totalRequests}`);

  // Ghi nhận status + response time khi hoàn tất
  res.on('finish', () => {
    const code = res.statusCode;
    monitor.statusCount[code] = (monitor.statusCount[code] || 0) + 1;
  });

  next();
});

// ============================================================
// HÀM DỰNG LAYOUT HTML DÙNG CHUNG
// ============================================================
function layout({ title, content, currentPath = '' }) {
  const nav = [
    { href: '/',      label: ' Trang chủ' },
    { href: '/news',  label: ' Tin tức' },
    { href: '/admin', label: ' Quản trị' },
    { href: '/stats', label: ' Thống kê' }
  ];

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Access Monitor</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header>
    <div class="container header-inner">
      <div>
        <h1>🛰️ Access Monitor</h1>
        <p class="subtitle">Hệ thống giám sát truy cập · Express</p>
      </div>
      <nav>
        ${nav.map(i => `
          <a href="${i.href}" class="${currentPath === i.href ? 'active' : ''}">${i.label}</a>
        `).join('')}
      </nav>
    </div>
  </header>

  <main class="container">
    ${content}
  </main>

  <footer>
    <div class="container">
      <p>© 2024 Access Monitor · Request #${monitor.totalRequests} · Uptime: ${formatUptime(Date.now() - monitor.startTime)}</p>
    </div>
  </footer>
</body>
</html>`;
}

function formatUptime(ms) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}h ${m}m ${sec}s`;
}

// ============================================================
// ROUTE / — TRANG CHỦ (HTTP 200)
// ============================================================
app.get('/', (req, res) => {
  res.status(200).send(layout({
    title: 'Trang chủ',
    currentPath: '/',
    content: `
      <h2> Chào mừng đến Hệ thống Giám sát Truy cập</h2>
      <p>Ứng dụng minh họa các tính năng của <strong>Express Framework</strong>:
         định tuyến, middleware ghi log, đếm yêu cầu, kiểm soát truy cập và giám sát thời gian thực.</p>

      <div class="cards">
        <div class="card">
          <h3> Tin tức</h3>
          <p>Danh sách bài viết mới nhất về Express & Node.js.</p>
          <a class="btn" href="/news">Xem ngay →</a>
        </div>
        <div class="card">
          <h3> Quản trị</h3>
          <p>Trang quản trị yêu cầu mã truy cập hợp lệ.</p>
          <a class="btn" href="/admin">Truy cập →</a>
        </div>
        <div class="card">
          <h3> Thống kê</h3>
          <p>Dashboard giám sát: số request, status code, top path...</p>
          <a class="btn" href="/stats">Xem thống kê →</a>
        </div>
      </div>

      <div class="info-box">
        <p> <strong>Gợi ý:</strong> Trang quản trị cần mã truy cập.
           Thử <code>/admin?code=admin123</code></p>
      </div>
    `
  }));
});

// ============================================================
// ROUTE /news — TRANG TIN TỨC (HTTP 200)
// ============================================================
app.get('/news', (req, res) => {
  const articles = [
    {
      id: 1,
      title: 'Express Framework là gì?',
      date: '2024-01-15',
      summary: 'Tìm hiểu về framework phổ biến nhất của Node.js và lý do nó được ưa chuộng.'
    },
    {
      id: 2,
      title: 'Middleware trong Express hoạt động thế nào?',
      date: '2024-01-16',
      summary: 'Khám phá cơ chế pipeline của middleware và ứng dụng thực tế khi ghi log, xác thực.'
    },
    {
      id: 3,
      title: 'Xử lý mã trạng thái HTTP: 200, 403, 404',
      date: '2024-01-17',
      summary: 'Cách trả về đúng mã trạng thái HTTP để client hiểu được kết quả xử lý.'
    },
    {
      id: 4,
      title: 'Giám sát truy cập với middleware ghi log',
      date: '2024-01-18',
      summary: 'Xây dựng hệ thống ghi nhật ký, đếm request và phân tích lưu lượng truy cập.'
    }
  ];

  res.status(200).send(layout({
    title: 'Tin tức',
    currentPath: '/news',
    content: `
      <h2> Tin tức</h2>
      <p>Tổng hợp bài viết về Express Framework và Node.js.</p>

      <div class="articles">
        ${articles.map(a => `
          <article class="article">
            <h3>${a.title}</h3>
            <p class="meta"> ${a.date}</p>
            <p>${a.summary}</p>
          </article>
        `).join('')}
      </div>
    `
  }));
});

// ============================================================
// MIDDLEWARE KIỂM SOÁT TRUY CẬP /admin
// ============================================================
function requireAdminAccess(req, res, next) {
  const code = req.query.code;

  if (code === ADMIN_CODE) {
    return next();
  }

  // Trả về HTTP 403 Forbidden
  return res.status(403).send(layout({
    title: '403 Forbidden',
    currentPath: '/admin',
    content: `
      <h2> 403 — Truy cập bị từ chối</h2>
      <div class="error-box">
        <p><strong>Bạn không có quyền truy cập trang quản trị.</strong></p>
        <p>Vui lòng cung cấp mã truy cập hợp lệ qua query string <code>?code=...</code></p>
      </div>

      <form class="access-form" method="GET" action="/admin">
        <label for="code">Mã truy cập</label>
        <input type="text" id="code" name="code" placeholder="Nhập mã truy cập..." required autofocus />
        <button class="btn" type="submit">Truy cập</button>
      </form>

      <div class="info-box">
        <p> <strong>Mã truy cập giả lập:</strong> <code>admin123</code></p>
      </div>
    `
  }));
}

// ============================================================
// ROUTE /admin — TRANG QUẢN TRỊ (HTTP 200 khi mã đúng)
// ============================================================
app.get('/admin', requireAdminAccess, (req, res) => {
  const avgTime = monitor.responseTimes.length
    ? (monitor.responseTimes.reduce((a, b) => a + b, 0) / monitor.responseTimes.length).toFixed(1)
    : '—';

  res.status(200).send(layout({
    title: 'Quản trị',
    currentPath: '/admin',
    content: `
      <h2> Trang quản trị</h2>
      <div class="success-box">
        <p> <strong>Truy cập thành công!</strong> Bạn đang ở trang quản trị hệ thống.</p>
      </div>

      <div class="admin-panel">
        <h3> Bảng điều khiển nhanh</h3>
        <ul>
          <li><span>Tổng số yêu cầu</span><strong>${monitor.totalRequests}</strong></li>
          <li><span>Log gần đây</span><strong>${monitor.recentLogs.length} / ${MAX_LOGS}</strong></li>
          <li><span>Mã truy cập hiện tại</span><code>${ADMIN_CODE}</code></li>
          <li><span>Thời gian hoạt động</span><strong>${formatUptime(Date.now() - monitor.startTime)}</strong></li>
          <li><span>Thời gian máy chủ</span><strong>${new Date().toLocaleString('vi-VN')}</strong></li>
        </ul>
      </div>

      <div class="info-box">
        <p> Xem dashboard giám sát chi tiết tại <a href="/stats"><strong>/stats</strong></a></p>
      </div>
    `
  }));
});

// ============================================================
// ROUTE /stats — DASHBOARD GIÁM SÁT (HTTP 200)
// ============================================================
app.get('/stats', (req, res) => {
  // Sắp xếp top path theo số lần truy cập
  const topPaths = Object.entries(monitor.pathCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const maxPathCount = topPaths[0]?.[1] || 1;

  // Phân bố method
  const methodRows = Object.entries(monitor.methodCount)
    .sort((a, b) => b[1] - a[1]);

  // Phân bố status
  const statusRows = [200, 403, 404, 500]
    .filter(s => monitor.statusCount[s] > 0)
    .map(s => ({ code: s, count: monitor.statusCount[s] }));

  const totalForPct = monitor.totalRequests || 1;

  // Thời gian phản hồi trung bình
  const avgTime = monitor.recentLogs.length
    ? (monitor.recentLogs.reduce((a, b) => a + b.duration, 0) / monitor.recentLogs.length).toFixed(1)
    : '—';

  // Log gần đây
  const recent = monitor.recentLogs.slice(0, 25);

  res.status(200).send(layout({
    title: 'Thống kê',
    currentPath: '/stats',
    content: `
      <h2> Dashboard giám sát truy cập</h2>
      <p>Theo dõi lưu lượng, mã trạng thái và hiệu năng của máy chủ theo thời gian thực.</p>

      <!-- Thống kê tổng quan -->
      <div class="stats-grid">
        <div class="stat-box purple">
          <div class="stat-value">${monitor.totalRequests}</div>
          <div class="stat-label">Tổng yêu cầu</div>
        </div>
        <div class="stat-box green">
          <div class="stat-value">${monitor.statusCount[200] || 0}</div>
          <div class="stat-label">HTTP 200 (OK)</div>
        </div>
        <div class="stat-box orange">
          <div class="stat-value">${monitor.statusCount[403] || 0}</div>
          <div class="stat-label">HTTP 403 (Forbidden)</div>
        </div>
        <div class="stat-box red">
          <div class="stat-value">${monitor.statusCount[404] || 0}</div>
          <div class="stat-label">HTTP 404 (Not Found)</div>
        </div>
        <div class="stat-box blue">
          <div class="stat-value">${avgTime} ms</div>
          <div class="stat-label">Thời gian phản hồi TB</div>
        </div>
        <div class="stat-box teal">
          <div class="stat-value">${formatUptime(Date.now() - monitor.startTime)}</div>
          <div class="stat-label">Thời gian hoạt động</div>
        </div>
      </div>

      <!-- Top đường dẫn -->
      <h3>🔝 Top đường dẫn được truy cập nhiều nhất</h3>
      <div class="bar-list">
        ${topPaths.length
          ? topPaths.map(([path, count]) => `
              <div class="bar-row">
                <code class="bar-label">${path}</code>
                <div class="bar-track">
                  <div class="bar-fill" style="width: ${(count / maxPathCount * 100).toFixed(1)}%"></div>
                </div>
                <span class="bar-count">${count}</span>
              </div>
            `).join('')
          : '<p>Chưa có dữ liệu.</p>'
        }
      </div>

      <!-- Phân bố method -->
      <h3> Phân bố phương thức HTTP</h3>
      <div class="bar-list">
        ${methodRows.length
          ? methodRows.map(([method, count]) => `
              <div class="bar-row">
                <span class="method ${method}">${method}</span>
                <div class="bar-track">
                  <div class="bar-fill purple" style="width: ${(count / totalForPct * 100).toFixed(1)}%"></div>
                </div>
                <span class="bar-count">${count}</span>
              </div>
            `).join('')
          : '<p>Chưa có dữ liệu.</p>'
        }
      </div>

      <!-- Phân bố status code -->
      <h3> Phân bố mã trạng thái HTTP</h3>
      <div class="bar-list">
        ${statusRows.length
          ? statusRows.map(r => {
              const cls = r.code === 200 ? 'green' :
                          r.code === 403 ? 'orange' :
                          r.code === 404 ? 'red' : 'purple';
              return `
                <div class="bar-row">
                  <span class="status-badge ${cls}">${r.code}</span>
                  <div class="bar-track">
                    <div class="bar-fill ${cls}" style="width: ${(r.count / totalForPct * 100).toFixed(1)}%"></div>
                  </div>
                  <span class="bar-count">${r.count}</span>
                </div>
              `;
            }).join('')
          : '<p>Chưa có dữ liệu.</p>'
        }
      </div>

      <!-- Nhật ký gần đây -->
      <h3> Nhật ký 25 yêu cầu gần nhất</h3>
      <div class="table-wrap">
        <table class="log-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Method</th>
              <th>Đường dẫn</th>
              <th>Status</th>
              <th>Thời gian xử lý</th>
            </tr>
          </thead>
          <tbody>
            ${recent.length
              ? recent.map(e => {
                  const cls = e.status === 200 ? 'green' :
                              e.status === 403 ? 'orange' :
                              e.status === 404 ? 'red' : 'purple';
                  return `
                    <tr>
                      <td><code>${e.time.split('T')[1].split('.')[0]}</code></td>
                      <td><span class="method ${e.method}">${e.method}</span></td>
                      <td><code>${e.path}</code></td>
                      <td><span class="status-badge ${cls}">${e.status}</span></td>
                      <td>${e.duration} ms</td>
                    </tr>
                  `;
                }).join('')
              : `<tr><td colspan="5" style="text-align:center">Chưa có log nào — hãy truy cập các trang khác!</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `
  }));
});

// ============================================================
// MIDDLEWARE XỬ LÝ HTTP 404 — route không tồn tại
// ĐẶT SAU TẤT CẢ CÁC ROUTE
// ============================================================
app.use((req, res) => {
  res.status(404).send(layout({
    title: '404 Not Found',
    content: `
      <h2>🔍 404 — Không tìm thấy trang</h2>
      <div class="error-box">
        <p>Đường dẫn <code>${req.originalUrl}</code> không tồn tại trên máy chủ.</p>
      </div>
      <a class="btn" href="/">← Về trang chủ</a>
    `
  }));
});

// ============================================================
// MIDDLEWARE XỬ LÝ LỖI 500 (dự phòng)
// ============================================================
app.use((err, req, res, next) => {
  console.error(' Lỗi máy chủ:', err);
  res.status(500).json({
    status: 500,
    error: 'Internal Server Error',
    message: 'Đã xảy ra lỗi phía máy chủ.'
  });
});

// ============================================================
// KHỞI ĐỘNG SERVER
// ============================================================
app.listen(PORT, () => {
  console.log('═══════════════════════════════════════════════════');
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
  console.log(`🔐 Mã truy cập admin: ${ADMIN_CODE}`);
  console.log('═══════════════════════════════════════════════════');
});