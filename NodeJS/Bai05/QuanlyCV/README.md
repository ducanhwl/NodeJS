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

![Cài dependencies](docs/screenshots/02-npm-install.png)

![Cấu hình .env](docs/screenshots/03-env-config.png)

![Chạy server local](docs/screenshots/05-npm-run-dev.png)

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

![Form thêm công việc](docs/screenshots/07-ui-create-form.png)

![Tạo thành công](docs/screenshots/08-ui-created.png)

---

###  READ – Xem & lọc danh sách

**Xem tất cả:** mặc định khi mở trang.

**Lọc theo trạng thái:** chọn dropdown *Tất cả trạng thái* → `Hoàn thành` → danh sách tự cập nhật.

**Lọc theo ưu tiên:** chọn dropdown *Tất cả ưu tiên* → `Cao` → danh sách tự cập nhật.

**Lọc kết hợp:** chọn cả 2 dropdown → API gọi `/api/tasks?status=...&priority=...`.

![Lọc theo trạng thái](docs/screenshots/09-ui-filter-status.png)

![Lọc theo ưu tiên](docs/screenshots/10-ui-filter-priority.png)

---

###  UPDATE – Cập nhật công việc

**Cách 1 – Đánh dấu hoàn thành nhanh:**

Bấm ** Hoàn thành** trên card → trạng thái đổi sang `completed`, badge chuyển xanh, nút đổi thành ** Mở lại**.

![Đánh dấu hoàn thành](docs/screenshots/11-ui-complete.png)

**Cách 2 – Sửa chi tiết:**

1. Bấm ** Sửa** trên card.
2. Modal hiện ra với dữ liệu đã điền sẵn.
3. Chỉnh sửa bất kỳ trường nào.
4. Bấm ** Lưu**.

**Kết quả:** toast xanh *"Cập nhật thành công"*, card hiển thị dữ liệu mới.

![Modal sửa](docs/screenshots/12-ui-edit-modal.png)

---

###  DELETE – Xóa công việc

1. Bấm **🗑️ Xóa** trên card.
2. Hộp thoại xác nhận: *"Bạn có chắc muốn xóa công việc này?"* → **OK**.

**Kết quả:** toast xanh *"Đã xóa công việc"*, card biến mất, badge giảm số lượng.

![Xác nhận xóa](docs/screenshots/13-ui-delete-confirm.png)

![Sau khi xóa](docs/screenshots/14-ui-after-delete.png)

---

###  Test dữ liệu không hợp lệ

Giao diện tự validate ở client (HTML5 `required`) và hiển thị lỗi từ server bằng toast đỏ.

| Tình huống | Cách thử | Kết quả |
|---|---|---|
| Thiếu tiêu đề | Bỏ trống ô *Tiêu đề*, bấm Thêm | Trình duyệt chặn, hiện *"Please fill out this field"* |
| Thiếu thời hạn | Bỏ trống ô *Thời hạn* | Trình duyệt chặn |
| Lỗi từ server (priority sai) | Gọi API trực tiếp với dữ liệu sai | Toast đỏ hiện message từ server |

![Toast lỗi](docs/screenshots/15-ui-error-toast.png)

---

###  Kiểm chứng dữ liệu trong MongoDB

Sau khi thao tác trên giao diện, dữ liệu được lưu thật trong MongoDB:

```powershell
irm http://localhost:5000/api/tasks
```

Hoặc dùng **MongoDB Compass** → database `quanlycv` → collection `tasks`.

![Dữ liệu trong MongoDB](docs/screenshots/21-mongodb-data.png)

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

![Giao diện production](docs/screenshots/54-prod-ui.png)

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
