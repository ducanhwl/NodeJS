# README - `bai05.js`

---

##  Cấu trúc dữ liệu

- **Database**: `qlsv`
- **Collection**: `students`
- **Document mẫu** (giả định từ Bài 4):

```json
{
  "masv": "SV001",
  "hoten": "Nguyễn Văn A",
  "diem": 8.5
}
```

---

##  Giải thích chi tiết từng phần code

### 1. Khai báo và import thư viện

```js
const { MongoClient } = require('mongodb');
```

- `MongoClient`: lớp chính thức của MongoDB Node.js Driver dùng để tạo kết nối tới server MongoDB.

### 2. Cấu hình kết nối

```js
const uri            = 'mongodb://localhost:27017';
const dbName         = 'qlsv';
const collectionName = 'students';
```

| Biến | Ý nghĩa |
|---|---|
| `uri` | Chuỗi kết nối tới MongoDB local (mặc định port `27017`) |
| `dbName` | Tên database cần thao tác |
| `collectionName` | Tên collection chứa dữ liệu sinh viên |

> 💡 Việc tách các hằng số giúp dễ thay đổi khi chuyển sang môi trường khác (Atlas, Docker, ...).

### 3. Hàm `main()` và kết nối

```js
async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log(' Kết nối MongoDB thành công!');
```

- `new MongoClient(uri)`: khởi tạo đối tượng client.
- `await client.connect()`: mở kết nối tới server (bắt buộc phải `await` vì đây là thao tác bất đồng bộ).
- Sau khi kết nối, ta lấy `db` và `collection`:

```js
const db       = client.db(dbName);
const students = db.collection(collectionName);
```

### 4. Tác vụ 1 — Truy vấn điểm `>= 7`

```js
const filter = { diem: { $gte: 7 } };

const listFiltered = await students
  .find(filter)
  .sort({ diem: -1 })
  .toArray();
```

| Thành phần | Giải thích |
|---|---|
| `{ diem: { $gte: 7 } }` | Điều kiện lọc: `diem` lớn hơn hoặc bằng `7` (`$gte` = greater than or equal) |
| `.find(filter)` | Trả về con trỏ (cursor) tới các document khớp điều kiện |
| `.sort({ diem: -1 })` | Sắp xếp giảm dần theo `diem` (`-1`) |
| `.toArray()` | Chuyển cursor thành mảng JS để xử lý tiếp |

- Sau đó, code kiểm tra nếu mảng rỗng → in thông báo; ngược lại, in bảng `console.table` với 3 cột: `masv`, `hoten`, `diem`.

### 5. Tác vụ 2 — Cập nhật điểm theo `masv`

```js
const masvCanCapNhat = 'SV001';
const diemMoi        = 9.5;

const updateResult = await students.updateOne(
  { masv: masvCanCapNhat },
  { $set: { diem: diemMoi } }
);
```

| Thành phần | Giải thích |
|---|---|
| `updateOne(filter, update)` | Cập nhật **1 document duy nhất** khớp filter |
| `{ masv: ... }` | Filter để tìm đúng sinh viên cần sửa |
| `{ $set: { diem: diemMoi } }` | Toán tử `$set` chỉ cập nhật trường `diem`, giữ nguyên các trường khác |

**Kết quả trả về** (`updateResult`):

| Trường | Ý nghĩa |
|---|---|
| `matchedCount` | Số document khớp điều kiện filter |
| `modifiedCount` | Số document thực sự được ghi lại (nếu điểm mới **giống** điểm cũ, `modifiedCount` có thể bằng `0`) |

Code in ra thông báo tương ứng:

```js
if (updateResult.matchedCount === 0) { ... }
else { ... }
```

### 6. Tác vụ 3 — Kiểm tra lại kết quả sau cập nhật

```js
const svSauCapNhat = await students.findOne({ masv: masvCanCapNhat });
console.log(svSauCapNhat);
```

- `findOne()`: lấy đúng **1 document** theo filter `masv`.

```js
const listAfter = await students.find(filter).sort({ diem: -1 }).toArray();
```

- Chạy lại truy vấn ban đầu để so sánh danh sách `diem >= 7` **trước và sau** khi cập nhật.

### 7. Xử lý lỗi và đóng kết nối

```js
} catch (err) {
  console.error(' Lỗi:', err);
} finally {
  await client.close();
  console.log('\n Đã đóng kết nối MongoDB');
}
```

- `try / catch`: bắt mọi lỗi runtime (mất kết nối, sai cú pháp truy vấn, ...).
- `finally`: **luôn** đóng kết nối (`client.close()`) để giải phóng tài nguyên, kể cả khi có lỗi xảy ra.
- Đây là best practice bắt buộc khi làm việc với MongoDB driver.

---


