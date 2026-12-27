#  Bài 09 — Module, File System và Cơ sở dữ liệu


##  Mô tả chi tiết từng dòng code

Phần này giải thích **từng dòng** trong file `bai09.js`.

###  Phần khai báo và cấu hình

```javascript
const { MongoClient } = require('mongodb');
```

| Thành phần | Giải thích |
|------------|------------|
| `require('mongodb')` | Import module `mongodb` đã cài qua npm. |
| `{ MongoClient }` | Destructuring để lấy lớp `MongoClient` từ module. Đây là lớp chính dùng để tạo kết nối tới MongoDB server. |
| `const` | Khai báo hằng số — không thể gán lại giá trị. |

```javascript
const uri = 'mongodb://127.0.0.1:27017/qlsinhvien';
```

| Thành phần | Giải thích |
|------------|------------|
| `mongodb://` | Giao thức (scheme) của MongoDB connection string. |
| `127.0.0.1` | Địa chỉ IP localhost — MongoDB server chạy trên máy. |
| `:27017` | Cổng mặc định của MongoDB. |
| `/qlsinhvien` | Tên database sẽ sử dụng (được tạo tự động nếu chưa tồn tại). |

###  Hàm `main()` — hàm điều khiển chính

```javascript
async function main() {
```

| Thành phần | Giải thích |
|------------|------------|
| `async` | Khai báo hàm bất đồng bộ — cho phép dùng `await` bên trong. Mọi thao tác với MongoDB đều là bất đồng bộ. |
| `function main()` | Tên hàm chính, được gọi ở cuối file. |

```javascript
  const client = new MongoClient(uri);
```

| Thành phần | Giải thích |
|------------|------------|
| `new MongoClient(uri)` | Khởi tạo đối tượng `MongoClient` với URI đã cấu hình. Chưa kết nối ngay — chỉ tạo đối tượng. |

### Khối `try / catch / finally`

```javascript
  try {
```

| Thành phần | Giải thích |
|------------|------------|
| `try { ... }` | Mở khối xử lý lỗi. Mọi lỗi phát sinh bên trong (mất kết nối, lỗi query, …) sẽ nhảy vào `catch`. |

```javascript
    await client.connect();
    console.log(' Đã kết nối tới MongoDB');
```

| Dòng | Giải thích |
|------|------------|
| `await client.connect();` | Thực hiện kết nối thực sự tới MongoDB server. `await` chờ kết nối hoàn tất trước khi chạy dòng tiếp theo. |
| `console.log(...)` | In thông báo kết nối thành công ra console. |

```javascript
    const db = client.db('qlsinhvien');
    const collection = db.collection('students_test');
```

| Dòng | Giải thích |
|------|------------|
| `client.db('qlsinhvien')` | Lấy đối tượng đại diện cho database `qlsinhvien`. |
| `db.collection('students_test')` | Lấy đối tượng đại diện cho collection `students_test` bên trong database vừa chọn. Collection sẽ được tạo tự động khi ghi dữ liệu lần đầu. |

###  Bước 1 — Thêm 5 sinh viên mẫu

```javascript
    const students = [
      { masv: 'SV001', hoten: 'Nguyễn Văn An',  tuoi: 20, diem: 8.5 },
      { masv: 'SV002', hoten: 'Trần Thị Bình',  tuoi: 21, diem: 4.0 },
      { masv: 'SV003', hoten: 'Lê Văn Cường',   tuoi: 19, diem: 6.5 },
      { masv: 'SV004', hoten: 'Phạm Thị Dung',  tuoi: 22, diem: 3.5 },
      { masv: 'SV005', hoten: 'Hoàng Văn Em',   tuoi: 20, diem: 9.0 }
    ];
```

| Thành phần | Giải thích |
|------------|------------|
| `students` | Mảng chứa 5 object — mỗi object là một document sinh viên. |
| `masv` | Mã sinh viên (String) — dùng làm khóa để xóa ở bước 2. |
| `hoten` | Họ tên sinh viên (String). |
| `tuoi` | Tuổi (Number). |
| `diem` | Điểm trung bình (Number) — dùng làm điều kiện xóa ở bước 3. |

```javascript
    const insertResult = await collection.insertMany(students);
    console.log(` Đã thêm ${insertResult.insertedCount} sinh viên`);
```

| Dòng | Giải thích |
|------|------------|
| `collection.insertMany(students)` | Chèn toàn bộ mảng `students` vào collection trong một lệnh duy nhất. |
| `await` | Chờ lệnh chèn hoàn tất. |
| `insertResult` | Object kết quả trả về từ MongoDB. |
| `insertResult.insertedCount` | Số document đã chèn thành công (mong đợi: `5`). |
| Template literal `` `...${...}...` `` | Nội suy giá trị biến vào chuỗi. |

### Bước 2 — Xóa 1 sinh viên bằng `deleteOne()`

```javascript
    const deleteOneResult = await collection.deleteOne({ masv: 'SV002' });
    console.log(`  deleteOne() đã xóa ${deleteOneResult.deletedCount} sinh viên (masv: SV002)`);
```

| Dòng | Giải thích |
|------|------------|
| `collection.deleteOne({ masv: 'SV002' })` | Xóa **đúng 1 document** khớp với điều kiện `masv = 'SV002'`. Nếu có nhiều bản ghi trùng `masv`, chỉ bản ghi đầu tiên bị xóa. |
| `deleteOneResult.deletedCount` | Số document đã xóa — mong đợi: `1`. |
| `{ masv: 'SV002' }` | Filter object — điều kiện lọc document cần xóa. |

### Bước 3 — Xóa nhiều sinh viên bằng `deleteMany()`

```javascript
    const deleteManyResult = await collection.deleteMany({ diem: { $lt: 5 } });
    console.log(`  deleteMany() đã xóa ${deleteManyResult.deletedCount} sinh viên có điểm < 5`);
```

| Dòng | Giải thích |
|------|------------|
| `collection.deleteMany({ diem: { $lt: 5 } })` | Xóa **tất cả** document có `diem < 5`. |
| `$lt` | Toán tử so sánh "less than" (nhỏ hơn) của MongoDB. |
| `deleteManyResult.deletedCount` | Số document đã xóa — mong đợi: `2` (SV002 đã bị xóa ở bước trước nên không tính lại; còn SV002 ban đầu đã xóa; thực tế xóa SV002 một lần nữa nếu còn — nhưng SV002 đã bị xóa nên chỉ còn SV004). *Xem mục 7 để rõ kết quả.* |

> **Lưu ý quan trọng về thứ tự:**  
> - Sau bước 2, `SV002` (diem = 4.0) đã bị xóa.  
> - Bước 3 xóa các sinh viên có `diem < 5` trong số còn lại → chỉ còn `SV004` (diem = 3.5) bị xóa.  
> - Vậy `deleteManyResult.deletedCount = 1`.  
> - Số còn lại cuối cùng: `SV001` (8.5), `SV003` (6.5), `SV005` (9.0) → **3 sinh viên**.

### Bước 4 — Truy vấn danh sách còn lại bằng `find()`

```javascript
    const remaining = await collection.find({}).toArray();
```

| Thành phần | Giải thích |
|------------|------------|
| `collection.find({})` | Truy vấn tất cả document trong collection. `{}` là filter rỗng (không lọc gì). Trả về một **Cursor** (con trỏ duyệt kết quả). |
| `.toArray()` | Chuyển cursor thành mảng JavaScript để dễ xử lý. |
| `await` | Chờ truy vấn hoàn tất và trả về mảng. |
| `remaining` | Mảng các document sinh viên còn lại. |

```javascript
    console.log('\n Danh sách sinh viên còn lại:');
    if (remaining.length === 0) {
      console.log('   (Không còn sinh viên nào)');
    } else {
      remaining.forEach((sv, index) => {
        console.log(`   ${index + 1}. ${sv.masv} - ${sv.hoten} - Tuổi: ${sv.tuoi} - Điểm: ${sv.diem}`);
      });
    }
    console.log(`\n Tổng số sinh viên còn lại: ${remaining.length}`);
```

| Dòng | Giải thích |
|------|------------|
| `if (remaining.length === 0)` | Kiểm tra trường hợp collection rỗng — in thông báo thay vì danh sách trống. |
| `remaining.forEach((sv, index) => { ... })` | Duyệt qua từng phần tử trong mảng. `sv` là document sinh viên, `index` là chỉ số (bắt đầu từ 0). |
| `${index + 1}` | Đánh số thứ tự bắt đầu từ 1 thay vì 0. |
| `sv.masv`, `sv.hoten`, `sv.tuoi`, `sv.diem` | Truy cập các trường của document. |
| `\n` | Ký tự xuống dòng trong chuỗi. |

### 5.8. Khối `catch` — xử lý lỗi

```javascript
  } catch (error) {
    console.error(' Lỗi:', error);
  }
```

| Thành phần | Giải thích |
|------------|------------|
| `catch (error)` | Bắt mọi lỗi phát sinh trong khối `try`. |
| `console.error(...)` | In lỗi ra `stderr` — phân biệt với `console.log` in ra `stdout`. |
| `error` | Object lỗi chứa thông tin chi tiết (message, stack trace, …). |

### Khối `finally` — đóng kết nối

```javascript
  finally {
    await client.close();
    console.log('🔌 Đã đóng kết nối MongoDB');
  }
```

| Dòng | Giải thích |
|------|------------|
| `finally { ... }` | Khối luôn được thực thi **bất kể** `try` thành công hay `catch` chạy — đảm bảo kết nối luôn được đóng. |
| `await client.close()` | Đóng kết nối tới MongoDB, giải phóng tài nguyên. |
| `console.log(...)` | Thông báo đã đóng kết nối. |

### Gọi hàm `main()` và bắt lỗi ngoài cùng

```javascript
}

main().catch(console.error);
```

| Thành phần | Giải thích |
|------------|------------|
| `main()` | Gọi hàm chính — bắt đầu toàn bộ quy trình. |
| `.catch(console.error)` | Nếu `main()` reject (lỗi không được xử lý bên trong), in lỗi ra console. |

---
