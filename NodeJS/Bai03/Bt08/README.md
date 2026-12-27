#  README - Bài 08: Thực hành module `fs` trong Node.js

## Giải thích chi tiết từng dòng code

### Khai báo & import module

```js
const fs = require('fs').promises;
const path = require('path');
```

- `require('fs').promises`: Import module `fs` nhưng sử dụng phiên bản **Promise** (thay vì callback truyền thống). Cho phép dùng `await`.
- `require('path')`: Module xử lý đường dẫn, giúp ghép đường dẫn an toàn trên mọi hệ điều hành (`path.join`).

---

### Hàm `main()` và khai báo đường dẫn

```js
async function main() {
  const dataDir      = path.join(__dirname, 'data');
  const originalFile = path.join(dataDir, 'ghichu.txt');
  const renamedFile  = path.join(dataDir, 'ghichu_moi.txt');
  const tempFile     = path.join(dataDir, 'tam.txt');
```

- `async function main()`: Định nghĩa hàm bất đồng bộ để có thể dùng `await`.
- `__dirname`: Thư mục chứa file đang chạy (`bai08.js`).
- `path.join(...)`: Ghép đường dẫn tương đối → tuyệt đối, ví dụ: `<project>/data/ghichu.txt`.
- **4 biến đường dẫn**:
  - `dataDir`: Thư mục `data/`
  - `originalFile`: File gốc `ghichu.txt`
  - `renamedFile`: File sau khi đổi tên `ghichu_moi.txt`
  - `tempFile`: File tạm `tam.txt`

---

### Bước 1 - Tạo thư mục `data/`

```js
try {
  await fs.mkdir(dataDir, { recursive: true });
  console.log('✓ [1] Đã tạo thư mục: data/');
} catch (err) {
  console.error('✗ [1] Lỗi tạo thư mục:', err.message);
}
```

- `fs.mkdir(path, options)`: Tạo thư mục.
- `{ recursive: true }`: Nếu thư mục đã tồn tại **không báo lỗi**, và tự tạo các thư mục cha nếu chưa có.
- `try/catch`: Bắt lỗi nếu có sự cố (quyền truy cập, ổ đĩa...).

---

###  Bước 2 - Tạo và ghi nội dung file `ghichu.txt`

```js
const content =
  'Dòng 1: Xin chào Node.js!\n' +
  'Dòng 2: Đây là bài thực hành số 08.\n' +
  'Dòng 3: Thực hành module fs (File System).\n';

try {
  await fs.writeFile(originalFile, content, 'utf8');
  console.log('✓ [2] Đã tạo file: data/ghichu.txt (3 dòng nội dung)');
} catch (err) {
  console.error('✗ [2] Lỗi ghi file:', err.message);
}
```

- `content`: Chuỗi nội dung 3 dòng, mỗi dòng kết thúc bằng `\n` (newline).
- `fs.writeFile(file, data, encoding)`: 
  - Nếu file chưa tồn tại → **tạo mới**.
  - Nếu file đã tồn tại → **ghi đè**.
  - `'utf8'`: Đảm bảo tiếng Việt có dấu được ghi đúng encoding.

---

### Bước 3 - Đổi tên file

```js
try {
  await fs.rename(originalFile, renamedFile);
  console.log('✓ [3] Đã đổi tên: ghichu.txt -> ghichu_moi.txt');
} catch (err) {
  console.error('✗ [3] Lỗi đổi tên:', err.message);
}
```

- `fs.rename(oldPath, newPath)`: Đổi tên (hoặc di chuyển) file.
- Sau bước này, `ghichu.txt` **không còn tồn tại**, thay vào đó là `ghichu_moi.txt`.

---

###  Bước 4 - Đọc và hiển thị nội dung file sau khi đổi tên

```js
try {
  const data = await fs.readFile(renamedFile, 'utf8');
  console.log('✓ [4] Nội dung file data/ghichu_moi.txt:');
  console.log('---------------------------------------');
  console.log(data.trim());
  console.log('---------------------------------------');
} catch (err) {
  console.error('✗ [4] Lỗi đọc file:', err.message);
}
```

- `fs.readFile(path, encoding)`: Đọc toàn bộ nội dung file vào bộ nhớ.
- `'utf8'`: Trả về **chuỗi** (nếu không có encoding sẽ trả về `Buffer`).
- `data.trim()`: Loại bỏ ký tự xuống dòng cuối cùng để hiển thị gọn.
- Log có **đường kẻ ngang** để dễ nhìn nội dung.

---

###  Bước 5 - Tạo file tạm `tam.txt`

```js
try {
  await fs.writeFile(tempFile, 'File tạm, sẽ bị xóa.\n', 'utf8');
  console.log('✓ [5] Đã tạo file: data/tam.txt');
} catch (err) {
  console.error('✗ [5] Lỗi tạo tam.txt:', err.message);
}
```

- Tạo một file tạm để minh họa thao tác **xóa** ở bước kế tiếp.
- Nội dung đơn giản: `"File tạm, sẽ bị xóa."`

---

###  Bước 6 - Xóa file tạm `tam.txt`

```js
try {
  await fs.unlink(tempFile);
  console.log('✓ [6] Đã xóa file: data/tam.txt');
} catch (err) {
  console.error('✗ [6] Lỗi xóa file:', err.message);
}
```

- `fs.unlink(path)`: Xóa file (không xóa được thư mục — dùng `rmdir`/`rm` cho thư mục).
- Sau bước này, `tam.txt` **không còn tồn tại**.

---

###  Kết thúc chương trình

```js
console.log('\n=== HOÀN THÀNH TẤT CẢ THAO TÁC ===');
```

- In thông báo kết thúc sau khi hoàn tất cả 6 bước.

---

### Gọi hàm `main()` và bắt lỗi tổng

```js
main().catch(err => console.error('Lỗi không mong muốn:', err));
```

- Gọi hàm `main()`.
- `.catch(...)`: Bắt lỗi **không lường trước** (ví dụ: lỗi ngoài các khối `try/catch` bên trong).

---
