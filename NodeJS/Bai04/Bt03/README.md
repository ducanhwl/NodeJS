# Bài 03 — Hệ thống giám sát truy cập (Access Monitoring System)

###  Chạy server

```bash
npm start
# hoặc: node app.js
```

**Kết quả trên terminal:**

```
═══════════════════════════════════════════════════
✅ Server đang chạy tại http://localhost:3000
🔐 Mã truy cập admin: admin123
═══════════════════════════════════════════════════
```

### 1.4. Kiểm tra từng route

Mở terminal khác và chạy lần lượt:

| # | Lệnh `curl` | Mã HTTP mong đợi | Nội dung |
|---|---|---|---|
| 1 | `curl -i http://localhost:3000/` | **200** | HTML trang chủ |
| 2 | `curl -i http://localhost:3000/news` | **200** | HTML danh sách bài viết |
| 3 | `curl -i http://localhost:3000/stats` | **200** | HTML dashboard giám sát |
| 4 | `curl -i http://localhost:3000/admin` | **403** | Trang từ chối truy cập |
| 5 | `curl -i http://localhost:3000/admin?code=wrong` | **403** | Trang từ chối truy cập |
| 6 | `curl -i http://localhost:3000/admin?code=admin123` | **200** | Trang quản trị |
| 7 | `curl -i http://localhost:3000/khong-ton-tai` | **404** | Trang 404 |

### 1.5. Quan sát Server Logs trên terminal

Sau khi chạy các lệnh trên, console sẽ hiển thị:

```
[2024-01-20T08:15:22.345Z] GET / — IP: ::1
📊 Tổng số yêu cầu: 1
    ↳ 200 · 12ms
[2024-01-20T08:15:28.112Z] GET /news — IP: ::1
📊 Tổng số yêu cầu: 2
    ↳ 200 · 3ms
[2024-01-20T08:15:33.789Z] GET /admin — IP: ::1
📊 Tổng số yêu cầu: 3
    ↳ 403 · 2ms
[2024-01-20T08:15:40.221Z] GET /admin?code=admin123 — IP: ::1
📊 Tổng số yêu cầu: 4
    ↳ 200 · 4ms
[2024-01-20T08:15:45.001Z] GET /khong-ton-tai — IP: ::1
📊 Tổng số yêu cầu: 5
    ↳ 404 · 3ms
```

Đồng thời, file `logs.txt` trong thư mục dự án cũng ghi lại các dòng tương tự.

### 1.6. Dashboard giám sát `/stats`



### 1.7. Các ảnh của trang web

- <img width="361" height="327" alt="{D6A08096-80DF-4B6A-9AF8-FB3702F798F7}" src="https://github.com/user-attachments/assets/d60ab65e-cddc-4a99-91dc-c517b9c4c90f" />
 - Terminal chạy server + logs

- <img width="1268" height="787" alt="{EEF6FD05-71C0-4D14-89BA-21DA67DE46CB}" src="https://github.com/user-attachments/assets/a70585ba-3e1b-4c54-96c3-36d5a61ad96a" />

 - Trang chủ HTTP 200


- <img width="1268" height="789" alt="{6DD13D97-C224-4425-AC42-1B2AC17701A9}" src="https://github.com/user-attachments/assets/cc2e710e-1669-4174-ac22-8fc3103b3823" />

-  — Trang tin tức HTTP 200

- 
- <img width="1262" height="783" alt="{4EE1F48C-034F-417A-9BAA-CD7D3DE08156}" src="https://github.com/user-attachments/assets/00e71a2d-f141-4c6e-b7a8-e090037417bd" />

-   — Trang admin không có mã → 403

- 
- <img width="1262" height="853" alt="{368C30E5-3512-4F82-9B7C-63A9782CC8F9}" src="https://github.com/user-attachments/assets/7a1c2895-ba3a-4bcb-82eb-fcc411d7c23f" />

-  — Trang admin có mã đúng → 200

- 
- <img width="1898" height="992" alt="image" src="https://github.com/user-attachments/assets/0341ccf8-6c0a-4a96-895c-0e1cdd0eb455" />
  <img width="1898" height="847" alt="image" src="https://github.com/user-attachments/assets/bf2cd61a-dfd3-4766-93d6-24c3c630a35b" />

-  — Dashboard giám sát

- 
- <img width="1259" height="866" alt="{E803E737-5257-4A12-9056-33793B83C914}" src="https://github.com/user-attachments/assets/d991dc8c-f04d-4115-9bbe-1307592e5839" />

-  — Trang 404

- 
- <img width="1237" height="828" alt="{285F4E20-2839-4FE1-9D95-DC2FCD7343F3}" src="https://github.com/user-attachments/assets/6a6cbb38-21bc-4c45-b835-9a31a0a8e3b3" />

- — Nội dung file `logs.txt`
