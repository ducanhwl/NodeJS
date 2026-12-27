# 📚 BT05 — Website Quản lý Thư viện (Express MVC)

Bài tập 05 môn **Lập trình Node.js** — Xây dựng web với Express Framework theo mô hình **MVC**.

---

##  Cài đặt & chạy trên localhost

### 1. Clone repo và di chuyển vào thư mục `Bt05`

```bash
git clone <URL-REPO-CỦA-BẠN>
cd NodeJS/Bai04/Bt05
```

### 2. Cài dependencies

```bash
npm install
```

### 3. Chạy server

```bash
npm start
# hoặc chạy chế độ dev: npm run dev
```

Kết quả trên terminal:

```
🚀 Server đang chạy tại http://localhost:3000
```

### 4. Kiểm tra các bước trên trình duyệt

| Bước | URL | Kết quả |
|------|-----|---------|
| 1 | `http://localhost:3000` | Tự động chuyển về `/books` — hiển thị grid 12 cuốn sách |
| 2 | `http://localhost:3000/books?q=clean` | Hiện sách "Clean Code" |
| 3 | `http://localhost:3000/books/B001` | Trang chi tiết sách |
| 4 | `http://localhost:3000/books/new` | Form thêm sách |
| 5 | `http://localhost:3000/books/B001/edit` | Form sửa |
| 6 | `http://localhost:3000/books/B999` | Trang lỗi 404 thân thiện |

### 5. Ảnh minh họa các bước

> Chụp ảnh màn hình các bước trên và lưu vào thư mục `docs/` trong repo:
>
> - <img width="1212" height="992" alt="image" src="https://github.com/user-attachments/assets/8a0033ae-fa04-4623-b600-840665ea06c7" />
 — Trang danh sách sách
> -<img width="1153" height="658" alt="{63746739-7F6C-49ED-A97C-F4EA05E5FFE3}" src="https://github.com/user-attachments/assets/4d6f355d-b5e0-4b49-9f3b-a8bd2abf75b5" />
 — Kết quả tìm kiếm "Sapiens"
> -<img width="1177" height="657" alt="{80384C8C-32E2-40A0-BC02-A1D6ABF61CB5}" src="https://github.com/user-attachments/assets/d44fb831-4e98-4be0-b376-94ec14060a4c" />
 — Trang chi tiết sách
> - <img width="1438" height="988" alt="image" src="https://github.com/user-attachments/assets/6ed6cfa4-3302-4c7b-995c-2bc0d0c4529a" />
 — Form thêm sách
> - <img width="1272" height="981" alt="image" src="https://github.com/user-attachments/assets/44900ca4-ad98-41b9-b86d-4293ea7102c4" />
 — Báo lỗi khi nhập sai dữ liệu
> - <img width="1379" height="975" alt="image" src="https://github.com/user-attachments/assets/c13c2baf-a01e-4680-9e43-57dbe610f451" />
 — Trang sửa sách
> - <img width="909" height="697" alt="image" src="https://github.com/user-attachments/assets/4b2e0b77-ef04-495f-8b46-c75debf99a5f" />
 — Trang lỗi 404
> - <img width="571" height="418" alt="image" src="https://github.com/user-attachments/assets/b985e1ee-c026-4bc1-86d4-907ed98297f4" />
 — Terminal chạy server

Chèn ảnh vào README theo cú pháp:

```markdown
![Danh sách sách](docs/01-list.png)
![Kết quả tìm kiếm](docs/02-search.png)
![Chi tiết sách](docs/03-detail.png)
```

### 6. Kiểm tra log middleware

Mở file `logs/access.log` sau khi thao tác vài lần:

```
[2024-05-20T10:00:01.123Z] GET /books → 200 (23ms)
[2024-05-20T10:00:05.456Z] GET /books?q=clean → 200 (11ms)
[2024-05-20T10:00:09.789Z] GET /books/B999 → 404 (4ms)
```

---

## ☁️ Triển khai trên Free Host (Render)

### Cách 1: Triển khai bằng Render (khuyên dùng — miễn phí)

1. **Push code lên GitHub** (repo `Bt05`).
2. Truy cập <https://render.com> → **Sign up** (có thể dùng GitHub account).
3. **New +** → **Web Service** → **Connect GitHub** → chọn repo `Bt05`.
4. Cấu hình:
   | Trường | Giá trị |
   |--------|---------|
   | **Name** | `bt05-library` |
   | **Region** | Singapore (gần VN nhất) |
   | **Branch** | `main` |
   | **Runtime** | Node |
   | **Build Command** | `npm install` |
   | **Start Command** | `npm start` |
   | **Plan** | Free |
5. Nhấn **Create Web Service** → đợi 2–3 phút → lấy link dạng:

   ```
   https://bt05-library.onrender.com
   ```

6. **Kiểm tra** các route trên link production:

   ```
   https://bt05-library.onrender.com/books
   https://bt05-library.onrender.com/books/B001
   https://bt05-library.onrender.com/books/new
   https://bt05-library.onrender.com/books?q=harry
   ```

