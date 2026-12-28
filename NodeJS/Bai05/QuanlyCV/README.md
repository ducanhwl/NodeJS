<img width="775" height="33" alt="{B9407EA9-2B36-4EAA-B61B-ABF18F5C63BA}" src="https://github.com/user-attachments/assets/182797a0-720d-4b86-b939-ecd901272538" /><img width="520" height="139" alt="{4FE6D8A6-95A5-4C86-9ABC-66F7B8E04B6A}" src="https://github.com/user-attachments/assets/2b70dec7-1ff0-42f7-ab95-6c981eda86e0" /># QuanlyCV – RESTful API Quản lý công việc cá nhân


##  Danh sách API

Base URL local: `http://localhost:5000`

| # | Method | Endpoint | Chức năng | Thành công |
|---|---|---|---|---|
| 1 | GET | `/api/tasks` | Lấy danh sách công việc | 200 |
| 2 | GET | `/api/tasks/:id` | Xem chi tiết công việc | 200 |
| 3 | POST | `/api/tasks` | Thêm công việc mới | 201 |
| 4 | PUT | `/api/tasks/:id` | Cập nhật công việc | 200 |
| 5 | DELETE | `/api/tasks/:id` | Xóa công việc | 200 |
| 6 | GET | `/api/tasks?status=completed` | Lọc việc đã hoàn thành | 200 |
| 7 | GET | `/api/tasks?priority=high` | Lọc việc ưu tiên cao | 200 |
| 8 | GET | `/api/tasks?status=pending&priority=high` | Lọc kết hợp | 200 |
| 9 | GET | `/health` | Health check | 200 |

### Mã HTTP sử dụng

| Mã | Ý nghĩa | Khi nào trả |
|---|---|---|
| **200** | OK | GET / PUT / DELETE thành công |
| **201** | Created | POST thành công |
| **400** | Bad Request | Thiếu trường bắt buộc, sai enum, sai định dạng ID, JSON lỗi cú pháp |
| **404** | Not Found | ID không tồn tại, route không tồn tại |
| **500** | Internal Server Error | Lỗi DB, lỗi không xác định |

###  Request body mẫu – POST

```json
{
  "title": "Học NodeJS",
  "description": "Làm bài tập REST API",
  "dueDate": "2026-12-31T17:00:00.000Z",
  "priority": "high",
  "status": "pending"
}
```

### 4.3. Response mẫu – POST thành công (201)

```json
{
  "success": true,
  "message": "Tạo công việc thành công",
  "data": {
    "_id": "675e1a2b3c4d5e6f7a8b9c0d",
    "title": "Học NodeJS",
    "description": "Làm bài tập REST API",
    "dueDate": "2026-12-31T17:00:00.000Z",
    "priority": "high",
    "status": "pending",
    "createdAt": "2026-12-28T08:00:00.000Z",
    "updatedAt": "2026-12-28T08:00:00.000Z"
  }
}
```

### 4.4. Response mẫu – GET danh sách (200)

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "675e1a2b3c4d5e6f7a8b9c0d",
      "title": "Học NodeJS",
      "priority": "high",
      "status": "pending",
      "dueDate": "2026-12-31T17:00:00.000Z",
      "createdAt": "2026-12-28T08:00:00.000Z",
      "updatedAt": "2026-12-28T08:00:00.000Z"
    }
  ]
}
```

### 4.5. Response lỗi – thiếu `title` (400)

```json
{
  "success": false,
  "message": "Dữ liệu không hợp lệ",
  "errors": [
    "Tiêu đề là bắt buộc"
  ]
}
```

### 4.6. Response lỗi – ID sai định dạng (400)

```json
{
  "success": false,
  "message": "ID công việc không hợp lệ"
}
```

### 4.7. Response lỗi – không tìm thấy (404)

```json
{
  "success": false,
  "message": "Không tìm thấy công việc"
}
```

### 4.8. Response lỗi – server (500)

```json
{
  "success": false,
  "message": "Lỗi máy chủ nội bộ"
}
```

---

##  Mô hình dữ liệu

###  Schema Mongoose

```js
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề là bắt buộc'],
      trim: true,
      maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Mô tả không được vượt quá 1000 ký tự'],
      default: ''
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn là bắt buộc']
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Mức độ ưu tiên chỉ nhận: low, medium, high'
      },
      default: 'medium'
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'in_progress', 'completed'],
        message: 'Trạng thái chỉ nhận: pending, in_progress, completed'
      },
      default: 'pending'
    }
  },
  { timestamps: true, versionKey: false }
);
```

###  Collection trong MongoDB

- **Database:** `quanlycv`
- **Collection:** `tasks`
- **Index:** `{ status: 1, priority: 1 }` (tăng tốc truy vấn lọc)

---

##  Thực hiện trên máy cá nhân (localhost)
###  Cài đặt dependencies

```bash
npm install
```

Kết quả mong đợi:

```text
added 89 packages, and audited 90 packages in 5s
found 0 vulnerabilities
```

📸 **Ảnh:** <img width="422" height="137" alt="{8450A191-4D43-4695-B841-04509429310C}" src="https://github.com/user-attachments/assets/6752e36b-5214-4691-8678-858a19fcb2ab" />


---

### 6.4. Cấu hình biến môi trường

```bash
cp .env.example .env
```

Mở `.env` và điền:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/quanlycv
NODE_ENV=development
```

---

###  Khởi động MongoDB local

**Windows** (chạy dưới quyền Administrator):

```powershell
net start MongoDB
```

**macOS** (nếu cài bằng Homebrew):

```bash
brew services start mongodb-community
```

**Linux**:

```bash
sudo systemctl start mongod
```

Kiểm tra MongoDB đang chạy:

```bash
mongosh --eval "db.runCommand({ ping: 1 })"
```

Kết quả mong đợi:

```text
{ ok: 1 }
```

📸 **Ảnh:** `docs/screenshots/04-mongodb-running.png`

---

### 6.6. Chạy server

```bash
npm run dev
```

Kết quả mong đợi trên terminal:

```text
✅ MongoDB Connected: 127.0.0.1
🚀 Server đang chạy tại http://localhost:5000
📚 API: http://localhost:5000/api/tasks
```

📸 **Ảnh:** <img width="468" height="137" alt="{9883C23A-DEEF-4940-888A-576F9670202A}" src="https://github.com/user-attachments/assets/eebc73ad-f93b-48a4-9162-639d06a1975c" />


---

###  Kiểm tra server hoạt động

Mở **terminal thứ hai**:

```bash
curl http://localhost:5000/health
```

Kết quả:

```json
{"ok":true,"message":"API đang hoạt động"}
```

📸 **Ảnh:** <img width="994" height="350" alt="{9FB29764-CA0C-4DE6-A517-7D07B2D0AA74}" src="https://github.com/user-attachments/assets/314d848e-d6e4-446d-b8ea-51a223f259ca" />


---

###  Thao tác CRUD nhanh bằng curl

####  Xem danh sách (rỗng ban đầu)

```bash
irm http://localhost:5000/api/tasks
```

```json
{"success":true,"count":0,"data":[]}
```

📸 **Ảnh:** <img width="577" height="103" alt="{9C88AA86-D406-447C-AF0E-91E771FFBEA3}" src="https://github.com/user-attachments/assets/9a162127-5119-4add-893d-0039a8eea410" />


---

####  Tạo công việc (POST → 201)

```bash
$body = @{
    title       = "Học NodeJS"
    description = "Làm bài tập REST API"
    dueDate     = "2026-12-31T17:00:00.000Z"
    priority    = "high"
    status      = "pending"
} | ConvertTo-Json

$task = irm -Method Post -Uri "http://localhost:5000/api/tasks" -ContentType "application/json" -Body $body
$task | ConvertTo-Json -Depth 5
```

Kết quả:

```json
$body = @{
    title       = "Học NodeJS"
    description = "Làm bài tập REST API"
    dueDate     = "2026-12-31T17:00:00.000Z"
    priority    = "high"
    status      = "pending"
} | ConvertTo-Json

$task = irm -Method Post -Uri "http://localhost:5000/api/tasks" -ContentType "application/json" -Body $body
$task | ConvertTo-Json -Depth 5
```

> **Lưu `_id`** để dùng cho các bước sau.

📸 **Ảnh:** <img width="887" height="394" alt="{DFA7C5F9-C7ED-40C0-9B8D-24522FBB66D5}" src="https://github.com/user-attachments/assets/4c050382-cf01-49aa-8205-57a5f5974f3e" />


---

####  Xem chi tiết theo ID (GET → 200)

```bash
irm "http://localhost:5000/api/tasks/$taskId" | ConvertTo-Json -Depth 5
```

📸 **Ảnh:** <img width="931" height="289" alt="{FD630A46-6278-42BA-B9F3-F506DCFA04DD}" src="https://github.com/user-attachments/assets/7274304c-1b13-4b63-8d40-89dc821a907c" />


---

#### Lọc công việc đã hoàn thành

```bash
curl -s "http://localhost:5000/api/tasks?status=completed" | jq
```

📸 **Ảnh:** `docs/screenshots/10-filter-completed.png`

---

####  Lọc công việc ưu tiên cao

```bash
irm "http://localhost:5000/api/tasks?status=completed"
```

📸 **Ảnh:** <img width="706" height="89" alt="{24161425-E9C8-4D1E-AE22-3E620191EB98}" src="https://github.com/user-attachments/assets/029fc3b3-f88f-4f95-861a-fdca443bc9d7" />


---

#### Lưu ID
```bash
$taskId = $task.data._id
```

####  Cập nhật công việc (PUT → 200)

```bash
$update = @{ status = "completed" } | ConvertTo-Json
>> irm -Method Put -Uri "http://localhost:5000/api/tasks/$taskId" -ContentType "application/json" -Body $update
```

Kết quả:

```json
success message                       data                                                                                                                                         
------- -------                       ----                                                                                                                                         
   True Cập nhật công việc thành công @{_id=6b31ab6f66cd9ad5a5d1e4e2; title=H?c NodeJS; description=L�m b�i t?p REST API; dueDate=2026-12-31T17:00:00.000Z; priority=high; status: completed

```

📸 **Ảnh:** <img width="1271" height="99" alt="{545AC8D3-2201-4F33-AF8F-5466CF7995AB}" src="https://github.com/user-attachments/assets/b66439ae-2bbc-4221-94f6-ab96f3b70d4e" />


---

#### Xóa công việc (DELETE → 200)

```bash
irm -Method Delete -Uri "http://localhost:5000/api/tasks/$taskId"
```

📸 **Ảnh:** <img width="1336" height="106" alt="{846063ED-7F4A-44DE-9D9E-268C69C22C91}" src="https://github.com/user-attachments/assets/63fa37d2-1515-4deb-8c54-443610adb8e4" />


---

####  Kiểm tra sau khi xóa (GET → 404)

```bash
try {
    irm "http://localhost:5000/api/tasks/$taskId"
} catch {
    "Status: $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

Kết quả:

```text
Status: 404
{"success":false,"message":"Không tìm thấy công việc"}
```

📸 **Ảnh:** <img width="520" height="139" alt="{4FE6D8A6-95A5-4C86-9ABC-66F7B8E04B6A}" src="https://github.com/user-attachments/assets/793775d7-da47-4ee6-b43b-3c35d3607f24" />


---

###  Test trường hợp dữ liệu không hợp lệ

#### Thiếu `title` → 400

```bash
try {
    irm -Method Post -Uri "http://localhost:5000/api/tasks" `
        -ContentType "application/json" `
        -Body '{"description":"Thiếu tiêu đề"}'
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 400
{"success":false,"message":"Dữ liệu không hợp lệ","errors":["Tiêu đề là bắt buộc","Thời hạn là bắt buộc"]}
```

📸 **Ảnh:** <img width="775" height="33" alt="{B9407EA9-2B36-4EAA-B61B-ABF18F5C63BA}" src="https://github.com/user-attachments/assets/101cf278-7148-4a97-9137-3fc70ef73abe" />


---

#### `priority` sai enum → 400

```bash
try {
    irm -Method Post -Uri "http://localhost:5000/api/tasks" `
        -ContentType "application/json" `
        -Body '{"title":"X","dueDate":"2026-12-31T17:00:00.000Z","priority":"urgent"}'
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 400
{"success":false,"message":"Dữ liệu không hợp lệ","errors":["Mức độ ưu tiên chỉ nhận: low, medium, high"]}
```

📸 **Ảnh:** <img width="845" height="170" alt="{E945786C-B4D2-454F-AEDA-643144403511}" src="https://github.com/user-attachments/assets/d9e78cfc-a9ff-40c7-a513-171613823b20" />


---

#### `status` sai enum → 400

```bash
try {
    irm -Method Post -Uri "http://localhost:5000/api/tasks" `
        -ContentType "application/json" `
        -Body '{"title":"X","dueDate":"2026-12-31T17:00:00.000Z","status":"done"}'
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 400
{"success":false,"message":"Dữ liệu không hợp lệ","errors":["Trạng thái chỉ nhận: pending, in_progress, completed"]}
```

📸 **Ảnh:** <img width="846" height="172" alt="{C3013BCE-6246-4E30-8F7A-F6F12B8D96F2}" src="https://github.com/user-attachments/assets/dd0e05d6-0d1a-45e7-b9ab-c78b09da9543" />


---

####  ID sai định dạng → 400

```bash
try {
    irm "http://localhost:5000/api/tasks/abc"
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 400
{"success":false,"message":"ID công việc không hợp lệ"}
```

📸 **Ảnh:** <img width="584" height="136" alt="{2A356019-2D00-4E6E-BE3C-66B3C00C5D4C}" src="https://github.com/user-attachments/assets/7b545db5-3412-497f-9320-6f399e4abd3f" />


---

#### JSON lỗi cú pháp → 400

```bash
try {
    irm -Method Post -Uri "http://localhost:5000/api/tasks" `
        -ContentType "application/json" `
        -Body '{title: "Thiếu nháy"}'
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 400
{"success":false,"message":"JSON không hợp lệ"}
```

📸 **Ảnh:** <img width="509" height="167" alt="{D964EFA3-B100-4643-8773-91B8749D8742}" src="https://github.com/user-attachments/assets/b5ed0f0b-f0ea-458f-9108-e0990ccc8774" />


---

####  Route không tồn tại → 404

```bash
try {
    irm "http://localhost:5000/api/unknown"
} catch {
    "HTTP $($_.Exception.Response.StatusCode.value__)"
    $_.ErrorDetails.Message
}
```

```text
HTTP 404
{"success":false,"message":"Không tìm thấy route: GET /api/unknown"}
```

📸 **Ảnh:** <img width="527" height="136" alt="{0446310D-CF79-4112-859D-266E28488567}" src="https://github.com/user-attachments/assets/95d1118b-b311-46ba-8ee4-0d8d3f54d0cc" />


---


### Script kiểm thử tự động trên PowerShell

Tạo file `scripts/smoke-test.ps1` và chạy để kiểm tra toàn bộ 13 case chỉ với 1 lệnh.

```powershell
cd NodeJS\Bai05\QuanlyCV
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\scripts\smoke-test.ps1
```

Kết quả mong đợi:

```text
OK   GET all                 -> 200
OK   POST thieu title        -> 400
OK   POST hop le             -> 201
OK   GET by id               -> 200
OK   PUT                     -> 200
OK   Filter completed        -> 200
OK   Filter high             -> 200
OK   DELETE                  -> 200
OK   GET sau xoa             -> 404
OK   Route sai               -> 404
```

📸 **Ảnh:** `docs/screenshots/22-smoke-test.png`

---

##  Triển khai trên free host

###  Deploy lên Render (miễn phí)

**Bước 1 – Đăng ký Render**

Truy cập [https://render.com](https://render.com) → **Get Started** → đăng ký bằng GitHub.

📸 **Ảnh:** `docs/screenshots/37-render-signup.png`

**Bước 2 – Tạo Web Service**

- Dashboard Render → **New +** → **Web Service**.
- Chọn **Build and deploy from a Git repository**.
- Kết nối repo `NodeJS` trên GitHub.

📸 **Ảnh:** `docs/screenshots/38-render-new-service.png`

**Bước 3 – Cấu hình service**

| Trường | Giá trị |
|---|---|
| **Name** | `quanlycv` |
| **Region** | Singapore |
| **Branch** | `main` |
| **Root Directory** | `Bai05/QuanlyCV` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |
| **Health Check Path** | `/health` |

📸 **Ảnh:** `docs/screenshots/39-render-config.png`

**Bước 4 – Thêm Environment Variables**

Trong tab **Environment** của Render:

| Key | Value |
|---|---|
| `MONGODB_URI` | `mongodb+srv://quanlycv_user:QuanlyCV@2026@cluster0.xxxxx.mongodb.net/quanlycv?retryWrites=true&w=majority` |
| `NODE_ENV` | `production` |

> **Không cần đặt `PORT`** – Render tự cấp và truyền qua biến môi trường.

📸 **Ảnh:** `docs/screenshots/40-render-env.png`

**Bước 5 – Deploy**

- Bấm **Create Web Service**.
- Render bắt đầu build. Chờ 2–5 phút.

Log build thành công:

```text
==> Building...
==> Running 'npm install'
added 89 packages
==> Running 'npm start'
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
🚀 Server đang chạy tại http://0.0.0.0:10000
==> Your service is live 🎉
```

📸 **Ảnh:** `docs/screenshots/41-render-deploy-success.png`

**Bước 6 – Kiểm tra service đã live**

```bash
curl https://quanlycv.onrender.com/health
```

Kết quả:

```json
{"ok":true,"message":"API đang hoạt động"}
```

📸 **Ảnh:** `docs/screenshots/42-render-health-check.png`

---

### 8.4. Kiểm thử API trên môi trường production

**Bước 1 – Cập nhật biến `baseUrl` trong Postman**

Mở collection → tab **Variables** → đổi:

```text
baseUrl = https://quanlycv.onrender.com
```

📸 **Ảnh:** `docs/screenshots/43-postman-prod-variable.png`

**Bước 2 – Chạy Collection Runner**

Chạy lại 13 test cases → **13/13 passed**.

📸 **Ảnh:** `docs/screenshots/44-postman-prod-run.png`

**Bước 3 – Test nhanh bằng curl trên production**

```bash
# Tạo task
curl -X POST https://quanlycv.onrender.com/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test production","dueDate":"2026-12-31T17:00:00.000Z","priority":"high"}'

# Xem danh sách
curl https://quanlycv.onrender.com/api/tasks

# Lọc
curl "https://quanlycv.onrender.com/api/tasks?priority=high"
```

📸 **Ảnh:** `docs/screenshots/45-prod-curl-test.png`

---


