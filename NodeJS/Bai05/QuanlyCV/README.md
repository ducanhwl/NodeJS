# QuanlyCV – Ứng dụng web quản lý công việc cá nhân


Mỗi công việc gồm:

| Trường | Kiểu | Mô tả | Bắt buộc |
|---|---|---|---|
| `title` | String (≤ 200) | Tiêu đề công việc | ✅ |
| `description` | String (≤ 1000) | Mô tả chi tiết | ❌ |
| `dueDate` | Date (ISO 8601) | Thời hạn hoàn thành | ✅ |
| `priority` | Enum | `low` / `medium` / `high` (mặc định `medium`) | ❌ |
| `status` | Enum | `pending` / `in_progress` / `completed` (mặc định `pending`) | ❌ |

---

##  Danh sách API

Base URL: `http://localhost:5000` (local) · `https://quanlycv.onrender.com` (production)

| Method | Endpoint | Chức năng | Thành công |
|---|---|---|---|
| GET | `/` | Giao diện web | 200 |
| GET | `/health` | Health check | 200 |
| GET | `/api` | Thông tin API (JSON) | 200 |
| GET | `/api/tasks` | Danh sách công việc | 200 |
| GET | `/api/tasks/:id` | Chi tiết công việc | 200 |
| POST | `/api/tasks` | Thêm công việc | 201 |
| PUT | `/api/tasks/:id` | Cập nhật công việc | 200 |
| DELETE | `/api/tasks/:id` | Xóa công việc | 200 |
| GET | `/api/tasks?status=completed` | Lọc hoàn thành | 200 |
| GET | `/api/tasks?priority=high` | Lọc ưu tiên cao | 200 |

**Mã HTTP:** `200` OK · `201` Created · `400` Bad Request · `404` Not Found · `500` Internal Error.

---

##  Chạy trên máy cá nhân (localhost)

###  Các lệnh thực hiện

```powershell
git clone https://github.com/ducanhwl/NodeJS.git
cd NodeJS\Bai05\QuanlyCV

npm install
cp .env.example .env
# Sửa .env: MONGODB_URI=mongodb://127.0.0.1:27017/quanlycv

npm run dev
```

Kết quả:

```text
✅ MongoDB Connected: 127.0.0.1
🚀 Server đang chạy tại http://localhost:5000
📚 API: http://localhost:5000/api/tasks
```

<img width="433" height="86" alt="{B3CE8F50-7212-4F75-B590-399E199AC30A}" src="https://github.com/user-attachments/assets/0d092630-321c-43db-9231-8a3007350abd" />


### 4.2. Mở giao diện web

Trình duyệt:

```text
http://localhost:5000/
```

---


##  Thao tác CRUD trực quan trên giao diện

###  CREATE – Thêm công việc

**Thao tác:**

 Điền form **"Thêm công việc mới"**:
   - Tiêu đề: `Học NodeJS`
   - Thời hạn: chọn ngày giờ
   - Ưu tiên: `Cao`
   - Trạng thái: `Chờ xử lý`
   - Mô tả: `Làm bài tập REST API`
 Bấm **➕ Thêm công việc**.

**Kết quả:** toast xanh *"Tạo công việc thành công"*, card mới xuất hiện đầu danh sách, badge số lượng tăng.

<img width="1288" height="794" alt="image" src="https://github.com/user-attachments/assets/61e312b5-42a1-4dc1-a739-c6f2fb10b901" />

<img width="1621" height="864" alt="{E57531F3-AD4F-4F9E-97D0-345D82666041}" src="https://github.com/user-attachments/assets/96925270-ac3c-4fda-8f0e-707edc8c5a1c" />

---

###  READ – Xem & lọc danh sách

**Xem tất cả:** mặc định khi mở trang.

**Lọc theo trạng thái:** chọn dropdown *Tất cả trạng thái* → `Hoàn thành` → danh sách tự cập nhật.

**Lọc theo ưu tiên:** chọn dropdown *Tất cả ưu tiên* → `Cao` → danh sách tự cập nhật.

**Lọc kết hợp:** chọn cả 2 dropdown → API gọi `/api/tasks?status=...&priority=...`.

<img width="1217" height="352" alt="image" src="https://github.com/user-attachments/assets/559f28bc-aeee-45b8-a8b0-c87e19003acb" />
Lọc theo trạng thái

<img width="1151" height="380" alt="{C0E42C7F-9455-45A0-8306-520010328524}" src="https://github.com/user-attachments/assets/261c6d13-dc7b-40f9-850c-f351928fc973" />
Lọc theo ưu tiên

---

###  UPDATE – Cập nhật công việc

**Cách 1 – Đánh dấu hoàn thành nhanh:**

Bấm ** Hoàn thành** trên card → trạng thái đổi sang `completed`, badge chuyển xanh, nút đổi thành ** Mở lại**.

<img width="1082" height="252" alt="image" src="https://github.com/user-attachments/assets/0e69581b-acbf-4d37-82a6-53711c448dc3" />
<img width="1082" height="206" alt="{A6822CAD-FCE3-4221-BCFD-8069455FA94F}" src="https://github.com/user-attachments/assets/05ca2e92-2bf4-411b-85ad-c865f4c6badb" />


**Cách 2 – Sửa chi tiết:**

1. Bấm ** Sửa** trên card.
2. Modal hiện ra với dữ liệu đã điền sẵn.
3. Chỉnh sửa bất kỳ trường nào.
4. Bấm ** Lưu**.

**Kết quả:** toast xanh *"Cập nhật thành công"*, card hiển thị dữ liệu mới.
<img width="489" height="424" alt="{A5732E96-1791-40E1-A42D-EB31971F9947}" src="https://github.com/user-attachments/assets/c0eb0dc8-98a1-4316-886f-d87c8c1e8c94" />

<img width="1510" height="491" alt="image" src="https://github.com/user-attachments/assets/4f54ede7-ae71-4ab3-b145-b48bf1a88866" />

---

###  DELETE – Xóa công việc

1. Bấm **🗑️ Xóa** trên card.
2. Hộp thoại xác nhận: *"Bạn có chắc muốn xóa công việc này?"* → **OK**.

**Kết quả:** toast xanh *"Đã xóa công việc"*, card biến mất, badge giảm số lượng.

<img width="484" height="155" alt="image" src="https://github.com/user-attachments/assets/a776b292-1edb-4d19-8035-7a7efb427ad9" />


---
Xác nhận xoá
---
<img width="1185" height="390" alt="image" src="https://github.com/user-attachments/assets/6fb7bde9-e694-495a-bbf7-cdd7e8947b88" />



---
Sau khi xoá
---


###  Kiểm chứng dữ liệu trong MongoDB

Sau khi thao tác trên giao diện, dữ liệu được lưu thật trong MongoDB:

```powershell
irm http://localhost:5000/api/tasks
```

Hoặc dùng **MongoDB Compass** → database `quanlycv` → collection `tasks`.

<img width="1864" height="625" alt="image" src="https://github.com/user-attachments/assets/5fde85d9-3445-4e3f-bc2d-b8888069dd8e" />


---

##  Triển khai trên free host


###  Deploy lên Render

1. Push code lên GitHub.
2. Vào [render.com](https://render.com) → **New + → Web Service** → kết nối repo `NodeJS`.
3. Cấu hình:

| Trường | Giá trị |
|---|---|
| Name | `quanlycv` |
| Region | Singapore |
| Root Directory | `Bai05/QuanlyCV` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |
| Health Check Path | `/health` |

4. Tab **Environment** → thêm:

| Key | Value |
|---|---|
| `MONGODB_URI` |mongodb://quanlycv:anh123456@ac-m1wf9am-shard-00-00.et80uce.mongodb.net:27017,ac-m1wf9am-shard-00-01.et80uce.mongodb.net:27017,ac-m1wf9am-shard-00-02.et80uce.mongodb.net:27017/?ssl=true&replicaSet=atlas-p3jvnk-shard-0&authSource=admin|
| `NODE_ENV` | `production` |

>  **Không đặt `PORT`** – Render tự cấp.

5. Bấm **Create Web Service** → chờ build & deploy (~2 phút).

Log thành công:

```text
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
🚀 Server đang chạy tại http://localhost:10000
==> Your service is live 🎉
```

<img width="1797" height="840" alt="image" src="https://github.com/user-attachments/assets/0e981573-4c45-42d2-9e20-926a48fc09a6" />


###  Truy cập giao diện trên production

Mở trình duyệt:

```text
https://quanlycv.onrender.com/
```

Giao diện web hiển thị giống hệt localhost, thao tác CRUD trực tiếp trên dữ liệu Atlas.

<img width="1252" height="796" alt="{753CBF46-17C4-4E00-AD1F-5979D755BA01}" src="https://github.com/user-attachments/assets/6d5d84bc-90b8-4996-af70-6cc9beaf020a" />


---

##  Đường link ứng dụng đã triển khai

| Mục đích | URL |
|---|---|
| **Giao diện web (CRUD trực quan)** | `https://quanlycv.onrender.com/` |
| **Health check** | `https://quanlycv.onrender.com/health` |
| **Thông tin API (JSON)** | `https://quanlycv.onrender.com/api` |
| **API tasks** | `https://quanlycv.onrender.com/api/tasks` |

| Thông tin | Giá trị |
|---|---|
| **Free host** | Render |
| **Service name** | `quanlycv` |
| **Database** | MongoDB Atlas M0 Free |
| **Repo GitHub** | `https://github.com/ducanhwl/NodeJS` |
| **Ngày deploy** | 28/12/2026 |
| **Trạng thái** | ✅ Live |

---

*README cho Bài 5 – Xây dựng ứng dụng web hướng máy chủ.*
