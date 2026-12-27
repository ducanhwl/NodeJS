# BT10 — Module, File System và cơ sở dữ liệu (MongoDB Aggregate + $lookup)


###  Giải thích từng khối code

#### 🔹 Khối 1 — Import module

```javascript
const { MongoClient } = require("mongodb");
```

- Dùng `require()` (CommonJS) để import module `mongodb`.
- `MongoClient` là class chính dùng để **kết nối** tới MongoDB server.
- Dấu `{}` là **destructuring** — chỉ lấy đúng thuộc tính `MongoClient` từ object trả về.

#### 🔹 Khối 2 — Khai báo hằng số kết nối

```javascript
const URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.MONGODB_DB || "bai10_db";
```

- `process.env.MONGODB_URI`: đọc biến môi trường (dùng khi deploy Atlas hoặc Docker).
- Toán tử `||` (logical OR): nếu biến môi trường **không có** → dùng giá trị mặc định.
- `URI`: địa chỉ kết nối MongoDB local.
- `DB_NAME`: tên database sẽ dùng, đặt là `bai10_db`.

#### 🔹 Khối 3 — Hàm `main()` và tạo client

```javascript
async function main() {
  const client = new MongoClient(URI);
```

- `async function main()`: hàm bất đồng bộ, cho phép dùng `await` bên trong.
- `new MongoClient(URI)`: tạo **đối tượng client** nhưng **chưa kết nối** — chỉ khởi tạo.

#### 🔹 Khối 4 — Kết nối và chọn database

```javascript
try {
  await client.connect();
  const db = client.db(DB_NAME);
```

- `await client.connect()`: **thực sự mở kết nối** tới MongoDB.
- `client.db(DB_NAME)`: lấy **đối tượng database** `bai10_db`.
- `try { ... } finally { ... }`: đảm bảo **luôn đóng kết nối** dù có lỗi hay không.

#### 🔹 Khối 5 — Lấy tham chiếu collection

```javascript
const departments = db.collection("departments");
const students = db.collection("students_join");
```

- `db.collection("tên")`: trả về **đối tượng collection**.
- Nếu collection **chưa tồn tại**, MongoDB sẽ **tự động tạo** khi insert dữ liệu đầu tiên.
- Ở đây lưu 2 biến để dùng lại nhiều lần, tránh gọi lại `db.collection(...)`.

#### 🔹 Khối 6 — Xóa dữ liệu cũ (idempotent)

```javascript
await departments.drop().catch(() => {});
await students.drop().catch(() => {});
```

- `drop()`: xóa collection nếu tồn tại.
- `.catch(() => {})`: **bỏ qua lỗi** nếu collection chưa tồn tại → đảm bảo script chạy lại nhiều lần vẫn **không trùng dữ liệu**.
- Đây là kỹ thuật **idempotent** — chạy bao nhiêu lần cũng cho cùng kết quả.

#### 🔹 Khối 7 — Tạo collection `departments`

```javascript
await departments.insertMany([
  { makhoa: "CNTT", tenkhoa: "Khoa Công nghệ thông tin" },
  { makhoa: "DTVT", tenkhoa: "Khoa Điện tử Viễn thông" },
  { makhoa: "QTKD", tenkhoa: "Khoa Quản trị Kinh doanh" }
]);
```

- `insertMany([...])`: chèn **nhiều document** cùng lúc, nhanh hơn gọi `insertOne` nhiều lần.
- Mỗi document có 2 trường bắt buộc theo đề: `makhoa` và `tenkhoa`.
- Chèn **3 khoa** (vượt yêu cầu tối thiểu 2).
- `makhoa` là **khóa nghiệp vụ** dùng để join với `students_join`.

#### 🔹 Khối 8 — Tạo collection `students_join`

```javascript
await students.insertMany([
  { masv: "SV001", hoten: "Nguyễn Văn An", makhoa: "CNTT" },
  { masv: "SV002", hoten: "Trần Thị Bình", makhoa: "DTVT" },
  { masv: "SV003", hoten: "Lê Văn Cường", makhoa: "CNTT" },
  { masv: "SV004", hoten: "Phạm Thị Dung", makhoa: "QTKD" },
  { masv: "SV005", hoten: "Hoàng Văn Em", makhoa: "DTVT" }
]);
```

- Mỗi document có 3 trường: `masv`, `hoten`, `makhoa`.
- Chèn **5 sinh viên** (vượt yêu cầu tối thiểu 4).
- Trường `makhoa` là **foreign key** trỏ tới `departments.makhoa`.
- Lưu ý: 2 sinh viên CNTT, 2 sinh viên DTVT, 1 sinh viên QTKD → kết quả join sẽ hiển thị đa dạng.

#### 🔹 Khối 9 — Bắt đầu aggregate pipeline

```javascript
const ketQua = await students
  .aggregate([
```

- `students.aggregate([...])`: gọi **aggregate pipeline** trên collection `students_join`.
- Pipeline là một **mảng các stage** — MongoDB sẽ thực thi **tuần tự** từng stage.
- Kết quả trả về là **cursor** → cần `.toArray()` để chuyển thành mảng JS.

#### 🔹 Khối 10 — Stage 1: `$lookup` (join)

```javascript
{
  $lookup: {
    from: "departments",
    localField: "makhoa",
    foreignField: "makhoa",
    as: "khoa"
  }
}
```

| Trường | Ý nghĩa |
|--------|---------|
| `from` | Collection cần join tới: `departments` |
| `localField` | Trường trong `students_join` dùng để join: `makhoa` |
| `foreignField` | Trường trong `departments` dùng để join: `makhoa` |
| `as` | Tên trường **mảng kết quả** gắn vào mỗi document: `khoa` |

> Sau stage này, mỗi sinh viên sẽ có thêm trường `khoa` là **mảng** các document khoa khớp (thường chỉ có 1 phần tử).

#### 🔹 Khối 11 — Stage 2: `$unwind` (làm phẳng mảng)

```javascript
{
  $unwind: {
    path: "$khoa",
    preserveNullAndEmptyArrays: true
  }
}
```

- `$unwind`: **tách mảng** thành từng document riêng lẻ.
- `path: "$khoa"`: unwrap trường `khoa` (dấu `$` để chỉ **đường dẫn trường**).
- `preserveNullAndEmptyArrays: true`: nếu sinh viên **không có khoa khớp** thì vẫn giữ lại (với `khoa = null`) → tránh mất dữ liệu.
- Sau stage này, `khoa` trở thành **object** (không còn là mảng), ví dụ:

```json
{
  "masv": "SV001",
  "hoten": "Nguyễn Văn An",
  "makhoa": "CNTT",
  "khoa": { "makhoa": "CNTT", "tenkhoa": "Khoa Công nghệ thông tin" }
}
```

#### 🔹 Khối 12 — Stage 3: `$project` (chọn trường hiển thị)

```javascript
{
  $project: {
    _id: 0,
    masv: 1,
    hoten: 1,
    makhoa: 1,
    tenkhoa: "$khoa.tenkhoa"
  }
}
```

| Trường | Ý nghĩa |
|--------|---------|
| `_id: 0` | **Ẩn** trường `_id` mặc định của MongoDB |
| `masv: 1` | Giữ trường `masv` |
| `hoten: 1` | Giữ trường `hoten` |
| `makhoa: 1` | Giữ trường `makhoa` |
| `tenkhoa: "$khoa.tenkhoa"` | **Đưa `tenkhoa` lên cùng cấp** với các trường khác |

> **Điểm quan trọng:** `"$khoa.tenkhoa"` là **đường dẫn trường lồng** trong object `khoa` — dấu `$` báo cho MongoDB biết đây là **giá trị của trường**, không phải chuỗi thường.
>
> Sau stage này, mỗi document có dạng phẳng:
> ```json
> {
>   "masv": "SV001",
>   "hoten": "Nguyễn Văn An",
>   "makhoa": "CNTT",
>   "tenkhoa": "Khoa Công nghệ thông tin"
> }
> ```

#### 🔹 Khối 13 — Stage 4: `$sort` (sắp xếp)

```javascript
{
  $sort: { masv: 1 }
}
```

- `1`: **tăng dần** (A → Z, 0 → 9).
- `-1`: giảm dần.
- Sắp xếp theo `masv` để kết quả hiển thị đẹp, dễ đối chiếu.

#### 🔹 Khối 14 — Kết thúc pipeline

```javascript
])
.toArray();
```

- `.toArray()`: chuyển **cursor** (kết quả duyệt từng phần tử) thành **mảng JS** để dùng `console.table()`.
- Nếu không gọi `.toArray()`, kết quả là cursor — `console.table()` không hiển thị đẹp.

#### 🔹 Khối 15 — Hiển thị kết quả

```javascript
console.log("===== DANH SÁCH SINH VIÊN KÈM TÊN KHOA =====");
console.table(ketQua);
```

- `console.log`: in tiêu đề cho dễ đọc.
- `console.table`: in **bảng** đẹp, tự động căn cột → dễ thấy cột `tenkhoa` có giá trị.

#### 🔹 Khối 16 — Kiểm tra dữ liệu rỗng

```javascript
if (ketQua.length === 0) {
  console.log("Không có dữ liệu sinh viên.");
}
```

- Phòng trường hợp pipeline không trả về gì (ví dụ: collection rỗng) → in thông báo thân thiện.

#### 🔹 Khối 17 — Đóng kết nối (finally)

```javascript
} finally {
  await client.close();
}
```

- `finally`: **luôn chạy** dù trong `try` có lỗi hay không.
- `client.close()`: đóng kết nối MongoDB → **giải phóng tài nguyên**, tránh rò rỉ kết nối.
- Bắt buộc phải có để chương trình **kết thúc sạch**.

#### 🔹 Khối 18 — Gọi `main()` và xử lý lỗi toàn cục

```javascript
main().catch((err) => {
  console.error("Lỗi khi chạy chương trình:", err);
  process.exit(1);
});
```

- `main()`: gọi hàm async — trả về **Promise**.
- `.catch(...)`: bắt lỗi nếu có bất kỳ lỗi nào chưa được xử lý trong `main`.
- `console.error(...)`: in lỗi ra **stderr** (khác với stdout).
- `process.exit(1)`: thoát chương trình với **mã lỗi 1** (quy ước: 0 = thành công, khác 0 = thất bại).

---